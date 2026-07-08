export type Day = 'Saturday' | 'Sunday'

export type Interest =
  | 'Food'
  | 'Outdoors'
  | 'Movies'
  | 'Shopping'
  | 'Live Music'
  | 'Sports'
  | 'Museums'
  | 'Nightlife'
  | 'Wellness'
  | 'Social'
  | 'Rest'
  | 'Family'
  | 'Budget Friendly'
  | 'Learning'
  | 'Career'
  | 'Fitness'
  | 'Art'
  | 'Community'

export type BudgetPreference = 'Free' | 'Low' | 'Medium' | 'Premium'

export type TravelRadiusKm = 2 | 5 | 10 | 25

export type WeekendVibe =
  | 'Relaxing'
  | 'Adventurous'
  | 'Social'
  | 'Productive'
  | 'Family-friendly'
  | 'Balanced'

export interface UserPreferences {
  location: string
  interests: Interest[]
  budgetPreference: BudgetPreference
  travelRadiusKm: TravelRadiusKm
  weekendVibe: WeekendVibe
}

export type GoalCategory =
  | 'Health'
  | 'Career'
  | 'Learning'
  | 'Creative'
  | 'Social'
  | 'Finance'
  | 'Personal'

export type GoalPriority = 'Low' | 'Medium' | 'High'

export interface LongTermGoal {
  id: string
  title: string
  category: GoalCategory
  priority: GoalPriority
  targetDate: string
  weeklyHours: number
  preferredSessionMinutes: number
  notes: string
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced'

export type LearningStyle =
  | 'Solo Practice'
  | 'Class'
  | 'Community Event'
  | 'Online Learning'
  | 'Mixed'

export interface HobbyLearningGoal {
  id: string
  hobbyName: string
  currentLevel: SkillLevel
  targetLevel: SkillLevel
  learningStyle: LearningStyle
  weeklyPracticeHours: number
  preferredSessionMinutes: number
  wantsCommunityEvents: boolean
}

export type ActivityCategory =
  | 'Food'
  | 'Outdoors'
  | 'Learning'
  | 'Fitness'
  | 'Creative'
  | 'Social'
  | 'Career'
  | 'Rest'
  | 'Community'
  | 'Event'
  | 'Other'

export interface Activity {
  id: string
  title: string
  day: Day
  startTime: string
  endTime?: string
  location: string
  category: ActivityCategory
  estimatedCost: number
  notes: string
  completed: boolean
  sourceRecommendationId?: string
  linkedGoalId?: string
  linkedHobbyGoalId?: string
  recommendationType?: RecommendationType
  bookingUrl?: string
}

export type EventSource = 'bookmyshow' | 'district' | 'mock'

export type RecommendationType =
  | 'Fun'
  | 'Goal Progress'
  | 'Community Event'
  | 'Ongoing Event'
  | 'Rest'

export type RecommendationCategory =
  | 'Comedy'
  | 'Music'
  | 'Workshop'
  | 'Theatre'
  | 'Sports'
  | 'Movies'
  | 'Food'
  | 'Art'
  | 'Adventure'
  | 'Community'
  | 'Fitness'
  | 'Learning'
  | 'Career'
  | 'Rest'

export interface Recommendation {
  id: string
  title: string
  category: RecommendationCategory
  recommendationType: RecommendationType
  source: EventSource
  sourceLabel: 'BookMyShow' | 'District' | 'Mock'
  location: string
  venue: string
  suggestedDay: Day
  suggestedStartTime: string
  suggestedEndTime: string
  estimatedDurationMinutes: number
  priceText: string
  estimatedCost: number
  score: number
  reason: string
  matchedGoalId?: string
  matchedHobbyGoalId?: string
  bookingUrl?: string
  tags: string[]
}

export interface ExternalEvent {
  id: string
  source: EventSource
  sourceLabel: 'BookMyShow' | 'District' | 'Mock'
  title: string
  category: RecommendationCategory
  venue: string
  city: string
  locationText: string
  startDateTime: string
  endDateTime: string
  priceText: string
  estimatedCost: number
  bookingUrl: string
  tags: string[]
}

export interface EventProviderInput {
  city: string
  interests: Interest[]
  budgetPreference: BudgetPreference
  travelRadiusKm: TravelRadiusKm
}

export interface EventProvider {
  getEvents(input: EventProviderInput): Promise<ExternalEvent[]>
}

export const INTEREST_OPTIONS: Interest[] = [
  'Food',
  'Outdoors',
  'Movies',
  'Shopping',
  'Live Music',
  'Sports',
  'Museums',
  'Nightlife',
  'Wellness',
  'Social',
  'Rest',
  'Family',
  'Budget Friendly',
  'Learning',
  'Career',
  'Fitness',
  'Art',
  'Community',
]

export const BUDGET_OPTIONS: BudgetPreference[] = ['Free', 'Low', 'Medium', 'Premium']

export const TRAVEL_RADIUS_OPTIONS: TravelRadiusKm[] = [2, 5, 10, 25]

export const WEEKEND_VIBE_OPTIONS: WeekendVibe[] = [
  'Relaxing',
  'Adventurous',
  'Social',
  'Productive',
  'Family-friendly',
  'Balanced',
]

export const GOAL_CATEGORY_OPTIONS: GoalCategory[] = [
  'Health',
  'Career',
  'Learning',
  'Creative',
  'Social',
  'Finance',
  'Personal',
]

export const GOAL_PRIORITY_OPTIONS: GoalPriority[] = ['Low', 'Medium', 'High']

export const SKILL_LEVEL_OPTIONS: SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced']

export const LEARNING_STYLE_OPTIONS: LearningStyle[] = [
  'Solo Practice',
  'Class',
  'Community Event',
  'Online Learning',
  'Mixed',
]

export const DAY_OPTIONS: Day[] = ['Saturday', 'Sunday']

export const ACTIVITY_CATEGORY_OPTIONS: ActivityCategory[] = [
  'Food',
  'Outdoors',
  'Learning',
  'Fitness',
  'Creative',
  'Social',
  'Career',
  'Rest',
  'Community',
  'Event',
  'Other',
]

export const RECOMMENDATION_CATEGORY_OPTIONS: RecommendationCategory[] = [
  'Comedy',
  'Music',
  'Workshop',
  'Theatre',
  'Sports',
  'Movies',
  'Food',
  'Art',
  'Adventure',
  'Community',
  'Fitness',
  'Learning',
  'Career',
  'Rest',
]

export const RECOMMENDATION_TAB_OPTIONS = [
  'For You',
  'Goal Progress',
  'Community Events',
  'Ongoing Events',
  'Relax & Recharge',
] as const

export type RecommendationTab = (typeof RECOMMENDATION_TAB_OPTIONS)[number]

export const SOURCE_FILTER_OPTIONS = ['All', 'BookMyShow', 'District', 'Mock'] as const

export type SourceFilter = (typeof SOURCE_FILTER_OPTIONS)[number]
