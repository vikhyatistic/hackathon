import { getGoalTemplateForGoal, hobbyActivityTemplates, vibeRestRecommendations } from '../data/mockGoalActivities'
import { BookMyShowEventProvider, DistrictEventProvider, MockEventProvider } from './eventProviders'
import type {
  BudgetPreference,
  Day,
  ExternalEvent,
  HobbyLearningGoal,
  Interest,
  LongTermGoal,
  Recommendation,
  RecommendationType,
  UserPreferences,
} from '../types'

interface RecommendationEngineInput {
  preferences: UserPreferences
  goals: LongTermGoal[]
  hobbyGoals: HobbyLearningGoal[]
  ignoredRecommendationIds: string[]
}

const SCORE_WEIGHTS = {
  goalAlignment: 30,
  interestMatch: 25,
  timeFit: 15,
  locationFit: 15,
  budgetFit: 10,
  novelty: 5,
} as const

const BUDGET_LIMITS: Record<BudgetPreference, number> = {
  Free: 0,
  Low: 400,
  Medium: 900,
  Premium: 10_000,
}

const normalizeText = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const getDayFromDate = (value: string): Day => {
  const date = new Date(value)
  return date.getDay() === 0 ? 'Sunday' : 'Saturday'
}

const toMinutesSinceMidnight = (hhmm: string): number => {
  const [hours, minutes] = hhmm.split(':').map(Number)
  return (hours * 60) + minutes
}

const minutesBetweenTimes = (start: string, end: string): number => {
  const diff = toMinutesSinceMidnight(end) - toMinutesSinceMidnight(start)
  return diff > 0 ? diff : 60
}

const deduplicateEvents = (events: ExternalEvent[]): ExternalEvent[] => {
  const deduplicated = new Map<string, ExternalEvent>()

  for (const event of events) {
    const dateKey = event.startDateTime.slice(0, 10)
    const key = `${normalizeText(event.title)}|${normalizeText(event.city)}|${dateKey}`

    const existing = deduplicated.get(key)
    if (!existing) {
      deduplicated.set(key, event)
      continue
    }

    const existingMetadataScore =
      existing.tags.length +
      (existing.bookingUrl ? 1 : 0) +
      (existing.priceText ? 1 : 0) +
      (existing.estimatedCost > 0 ? 1 : 0)

    const currentMetadataScore =
      event.tags.length +
      (event.bookingUrl ? 1 : 0) +
      (event.priceText ? 1 : 0) +
      (event.estimatedCost > 0 ? 1 : 0)

    if (currentMetadataScore > existingMetadataScore) {
      deduplicated.set(key, event)
    }
  }

  return Array.from(deduplicated.values())
}

const makeInterestSet = (interests: Interest[]): Set<string> =>
  new Set(interests.map((interest) => normalizeText(interest)))

const scoreInterestMatch = (recommendation: Recommendation, interests: Interest[]): number => {
  if (interests.length === 0) {
    return 0.5
  }

  const interestSet = makeInterestSet(interests)
  const tokenPool = [recommendation.title, recommendation.category, ...recommendation.tags]
    .map(normalizeText)
    .join(' ')

  let matches = 0
  for (const interest of interestSet) {
    if (tokenPool.includes(interest)) {
      matches += 1
    }
  }

  return Math.min(1, matches / Math.max(1, interestSet.size))
}

const scoreBudgetFit = (estimatedCost: number, budgetPreference: BudgetPreference): number => {
  const limit = BUDGET_LIMITS[budgetPreference]

  if (budgetPreference === 'Premium') {
    return 1
  }

  if (estimatedCost <= limit) {
    return 1
  }

  const overshootRatio = (estimatedCost - limit) / Math.max(1, limit + 1)
  return Math.max(0.1, 1 - overshootRatio)
}

const scoreLocationFit = (recommendation: Recommendation, location: string): number => {
  const normalizedLocation = normalizeText(location)

  if (!normalizedLocation) {
    return 0.65
  }

  const recommendationLocation = normalizeText(`${recommendation.location} ${recommendation.venue}`)
  return recommendationLocation.includes(normalizedLocation) ? 1 : 0.55
}

const scoreTimeFit = (recommendation: Recommendation, vibe: UserPreferences['weekendVibe']): number => {
  const startMinutes = toMinutesSinceMidnight(recommendation.suggestedStartTime)

  if (vibe === 'Relaxing') {
    return startMinutes >= 9 * 60 && startMinutes <= 18 * 60 ? 0.9 : 0.65
  }

  if (vibe === 'Adventurous') {
    return startMinutes < 11 * 60 || recommendation.category === 'Adventure' ? 0.9 : 0.7
  }

  if (vibe === 'Productive') {
    return startMinutes >= 8 * 60 && startMinutes <= 14 * 60 ? 0.9 : 0.6
  }

  if (vibe === 'Family-friendly') {
    return startMinutes >= 10 * 60 && startMinutes <= 19 * 60 ? 0.9 : 0.65
  }

  return 0.8
}

const scoreGoalAlignment = (recommendation: Recommendation): number => {
  if (recommendation.matchedGoalId || recommendation.matchedHobbyGoalId) {
    return 1
  }

  if (recommendation.recommendationType === 'Goal Progress') {
    return 0.75
  }

  if (recommendation.recommendationType === 'Rest') {
    return 0.65
  }

  return 0.45
}

const scoreNovelty = (recommendation: Recommendation, allRecommendations: Recommendation[]): number => {
  const categoryCounts = new Map<string, number>()

  for (const item of allRecommendations) {
    categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1)
  }

  const maxCount = Math.max(...categoryCounts.values())
  const currentCount = categoryCounts.get(recommendation.category) ?? 1

  if (maxCount <= 1) {
    return 1
  }

  return Math.max(0.3, 1 - ((currentCount - 1) / maxCount))
}

const scoreRecommendation = (
  recommendation: Recommendation,
  allRecommendations: Recommendation[],
  preferences: UserPreferences,
): number => {
  const goalAlignment = scoreGoalAlignment(recommendation)
  const interestMatch = scoreInterestMatch(recommendation, preferences.interests)
  const timeFit = scoreTimeFit(recommendation, preferences.weekendVibe)
  const locationFit = scoreLocationFit(recommendation, preferences.location)
  const budgetFit = scoreBudgetFit(recommendation.estimatedCost, preferences.budgetPreference)
  const novelty = scoreNovelty(recommendation, allRecommendations)

  const weightedScore =
    (goalAlignment * SCORE_WEIGHTS.goalAlignment) +
    (interestMatch * SCORE_WEIGHTS.interestMatch) +
    (timeFit * SCORE_WEIGHTS.timeFit) +
    (locationFit * SCORE_WEIGHTS.locationFit) +
    (budgetFit * SCORE_WEIGHTS.budgetFit) +
    (novelty * SCORE_WEIGHTS.novelty)

  return Math.max(0, Math.min(100, Math.round(weightedScore)))
}

const buildEventRecommendation = (event: ExternalEvent): Recommendation => {
  const suggestedStartTime = new Date(event.startDateTime).toTimeString().slice(0, 5)
  const suggestedEndTime = new Date(event.endDateTime).toTimeString().slice(0, 5)

  const recommendationType: RecommendationType =
    event.tags.some((tag) => normalizeText(tag).includes('community')) || event.category === 'Community'
      ? 'Community Event'
      : 'Ongoing Event'

  return {
    id: `event-${event.id}`,
    title: event.title,
    category: event.category,
    recommendationType,
    source: event.source,
    sourceLabel: event.sourceLabel,
    location: event.city,
    venue: event.venue,
    suggestedDay: getDayFromDate(event.startDateTime),
    suggestedStartTime,
    suggestedEndTime,
    estimatedDurationMinutes: minutesBetweenTimes(suggestedStartTime, suggestedEndTime),
    priceText: event.priceText,
    estimatedCost: event.estimatedCost,
    score: 0,
    reason: `${event.sourceLabel} ongoing event aligned with your interests and weekend plan.`,
    bookingUrl: event.bookingUrl,
    tags: event.tags,
  }
}

const buildGoalRecommendations = (goals: LongTermGoal[], city: string): Recommendation[] =>
  goals.map((goal) => {
    const template = getGoalTemplateForGoal(goal)
    const estimatedCost = goal.category === 'Health' ? 0 : goal.category === 'Creative' ? 200 : 0

    return {
      id: `goal-${goal.id}`,
      title: template.titleTemplate.replace('{goal}', goal.title),
      category: template.category,
      recommendationType: template.recommendationType,
      source: 'mock',
      sourceLabel: 'Mock',
      location: city || 'Your area',
      venue: 'Self-planned',
      suggestedDay: goal.priority === 'High' ? 'Sunday' : 'Saturday',
      suggestedStartTime: template.suggestedStartTime,
      suggestedEndTime: template.suggestedEndTime,
      estimatedDurationMinutes: goal.preferredSessionMinutes || template.defaultDurationMinutes,
      priceText: estimatedCost > 0 ? `INR ${estimatedCost}` : 'Free',
      estimatedCost,
      score: 0,
      reason: template.reasonTemplate.replace('{goal}', goal.title),
      matchedGoalId: goal.id,
      tags: template.tags,
    }
  })

const buildHobbyRecommendations = (hobbyGoals: HobbyLearningGoal[], city: string): Recommendation[] => {
  const recommendations: Recommendation[] = []

  hobbyGoals.forEach((hobbyGoal, index) => {
    const baseTemplate = hobbyActivityTemplates[index % hobbyActivityTemplates.length]
    recommendations.push({
      id: `hobby-${hobbyGoal.id}`,
      title: baseTemplate.titleTemplate.replace('{hobby}', hobbyGoal.hobbyName),
      category: baseTemplate.category,
      recommendationType: baseTemplate.recommendationType,
      source: 'mock',
      sourceLabel: 'Mock',
      location: city || 'Your area',
      venue: hobbyGoal.learningStyle === 'Class' ? 'Local studio/classroom' : 'Self-practice zone',
      suggestedDay: hobbyGoal.learningStyle === 'Community Event' ? 'Sunday' : 'Saturday',
      suggestedStartTime: baseTemplate.suggestedStartTime,
      suggestedEndTime: baseTemplate.suggestedEndTime,
      estimatedDurationMinutes: hobbyGoal.preferredSessionMinutes || baseTemplate.defaultDurationMinutes,
      priceText: hobbyGoal.learningStyle === 'Class' ? 'INR 500' : 'Free',
      estimatedCost: hobbyGoal.learningStyle === 'Class' ? 500 : 0,
      score: 0,
      reason: baseTemplate.reasonTemplate.replace('{hobby}', hobbyGoal.hobbyName),
      matchedHobbyGoalId: hobbyGoal.id,
      tags: [...baseTemplate.tags, hobbyGoal.hobbyName],
    })

    if (hobbyGoal.wantsCommunityEvents) {
      recommendations.push({
        id: `hobby-community-${hobbyGoal.id}`,
        title: `${hobbyGoal.hobbyName} community meetup`,
        category: 'Community',
        recommendationType: 'Community Event',
        source: 'mock',
        sourceLabel: 'Mock',
        location: city || 'Your area',
        venue: 'Community center',
        suggestedDay: 'Sunday',
        suggestedStartTime: '17:00',
        suggestedEndTime: '18:30',
        estimatedDurationMinutes: 90,
        priceText: 'Low cost',
        estimatedCost: 150,
        score: 0,
        reason: `Community interaction can accelerate confidence in ${hobbyGoal.hobbyName}.`,
        matchedHobbyGoalId: hobbyGoal.id,
        tags: ['Community', hobbyGoal.hobbyName, 'Social'],
      })
    }
  })

  return recommendations
}

const buildVibeRecommendation = (preferences: UserPreferences): Recommendation => {
  const template = vibeRestRecommendations[preferences.weekendVibe]

  return {
    id: `vibe-${normalizeText(preferences.weekendVibe)}`,
    title: template.titleTemplate,
    category: template.category,
    recommendationType: template.recommendationType,
    source: 'mock',
    sourceLabel: 'Mock',
    location: preferences.location || 'Your city',
    venue: 'Flexible',
    suggestedDay: 'Sunday',
    suggestedStartTime: template.suggestedStartTime,
    suggestedEndTime: template.suggestedEndTime,
    estimatedDurationMinutes: template.defaultDurationMinutes,
    priceText: 'Free',
    estimatedCost: 0,
    score: 0,
    reason: template.reasonTemplate,
    tags: template.tags,
  }
}

const buildInterestRecommendations = (preferences: UserPreferences): Recommendation[] => {
  const interestRecommendations: Recommendation[] = []

  const preferenceInterestMap: Partial<Record<Interest, { title: string; category: Recommendation['category']; tags: string[] }>> = {
    Food: {
      title: 'Try a new brunch spot',
      category: 'Food',
      tags: ['Food', 'Social'],
    },
    Outdoors: {
      title: 'Sunrise nature walk',
      category: 'Adventure',
      tags: ['Outdoors', 'Fitness'],
    },
    Movies: {
      title: 'Curated movie session',
      category: 'Movies',
      tags: ['Movies', 'Rest'],
    },
    Learning: {
      title: 'Self-learning deep dive',
      category: 'Learning',
      tags: ['Learning', 'Career'],
    },
    Fitness: {
      title: 'Weekend fitness challenge',
      category: 'Fitness',
      tags: ['Fitness', 'Health'],
    },
    Community: {
      title: 'Local volunteer or meetup hour',
      category: 'Community',
      tags: ['Community', 'Social'],
    },
  }

  preferences.interests.slice(0, 3).forEach((interest, index) => {
    const mapped = preferenceInterestMap[interest]
    if (!mapped) {
      return
    }

    const isSunday = index % 2 === 1
    interestRecommendations.push({
      id: `interest-${normalizeText(interest)}-${index}`,
      title: mapped.title,
      category: mapped.category,
      recommendationType: mapped.category === 'Community' ? 'Community Event' : 'Fun',
      source: 'mock',
      sourceLabel: 'Mock',
      location: preferences.location || 'Nearby',
      venue: 'Local neighborhood',
      suggestedDay: isSunday ? 'Sunday' : 'Saturday',
      suggestedStartTime: isSunday ? '11:00' : '16:30',
      suggestedEndTime: isSunday ? '12:30' : '18:00',
      estimatedDurationMinutes: 90,
      priceText: preferences.budgetPreference === 'Free' ? 'Free' : 'Low cost',
      estimatedCost: preferences.budgetPreference === 'Free' ? 0 : 250,
      score: 0,
      reason: `Built around your interest in ${interest}.`,
      tags: mapped.tags,
    })
  })

  return interestRecommendations
}

export const generateRecommendations = async (
  input: RecommendationEngineInput,
): Promise<Recommendation[]> => {
  const { preferences, goals, hobbyGoals, ignoredRecommendationIds } = input

  const providers = [
    new MockEventProvider(),
    new BookMyShowEventProvider(),
    new DistrictEventProvider(),
  ]

  const providerInput = {
    city: preferences.location,
    interests: preferences.interests,
    budgetPreference: preferences.budgetPreference,
    travelRadiusKm: preferences.travelRadiusKm,
  }

  const eventArrays = await Promise.all(providers.map((provider) => provider.getEvents(providerInput)))
  const deduplicatedEvents = deduplicateEvents(eventArrays.flat())

  const eventRecommendations = deduplicatedEvents.map(buildEventRecommendation)
  const goalRecommendations = buildGoalRecommendations(goals, preferences.location)
  const hobbyRecommendations = buildHobbyRecommendations(hobbyGoals, preferences.location)
  const vibeRecommendation = buildVibeRecommendation(preferences)
  const interestRecommendations = buildInterestRecommendations(preferences)

  const unscoredRecommendations = [
    ...goalRecommendations,
    ...hobbyRecommendations,
    ...eventRecommendations,
    ...interestRecommendations,
    vibeRecommendation,
  ]

  const filtered = unscoredRecommendations.filter(
    (recommendation) => !ignoredRecommendationIds.includes(recommendation.id),
  )

  const scoredRecommendations = filtered.map((recommendation) => ({
    ...recommendation,
    score: scoreRecommendation(recommendation, filtered, preferences),
  }))

  return scoredRecommendations.sort((a, b) => b.score - a.score)
}
