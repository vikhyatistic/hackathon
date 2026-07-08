import type { Activity, HobbyLearningGoal, LongTermGoal, Recommendation, UserPreferences } from '../types'

const STORAGE_KEYS = {
  preferences: 'masti.preferences',
  goals: 'masti.longTermGoals',
  hobbyGoals: 'masti.hobbyGoals',
  activities: 'masti.activities',
  recommendations: 'masti.recommendations',
  ignoredRecommendationIds: 'masti.ignoredRecommendationIds',
} as const

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) {
    return fallback
  }

  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

const load = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') {
    return fallback
  }

  return safeParse<T>(window.localStorage.getItem(key), fallback)
}

const save = <T>(key: string, value: T): void => {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(value))
}

export const loadPreferences = (fallback: UserPreferences): UserPreferences =>
  load<UserPreferences>(STORAGE_KEYS.preferences, fallback)

export const savePreferences = (preferences: UserPreferences): void => {
  save(STORAGE_KEYS.preferences, preferences)
}

export const loadGoals = (): LongTermGoal[] => load<LongTermGoal[]>(STORAGE_KEYS.goals, [])

export const saveGoals = (goals: LongTermGoal[]): void => {
  save(STORAGE_KEYS.goals, goals)
}

export const loadHobbyGoals = (): HobbyLearningGoal[] =>
  load<HobbyLearningGoal[]>(STORAGE_KEYS.hobbyGoals, [])

export const saveHobbyGoals = (hobbyGoals: HobbyLearningGoal[]): void => {
  save(STORAGE_KEYS.hobbyGoals, hobbyGoals)
}

export const loadActivities = (): Activity[] => load<Activity[]>(STORAGE_KEYS.activities, [])

export const saveActivities = (activities: Activity[]): void => {
  save(STORAGE_KEYS.activities, activities)
}

export const loadRecommendations = (): Recommendation[] =>
  load<Recommendation[]>(STORAGE_KEYS.recommendations, [])

export const saveRecommendations = (recommendations: Recommendation[]): void => {
  save(STORAGE_KEYS.recommendations, recommendations)
}

export const loadIgnoredRecommendationIds = (): string[] =>
  load<string[]>(STORAGE_KEYS.ignoredRecommendationIds, [])

export const saveIgnoredRecommendationIds = (ids: string[]): void => {
  save(STORAGE_KEYS.ignoredRecommendationIds, ids)
}
