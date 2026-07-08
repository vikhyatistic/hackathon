import { useEffect, useMemo, useState } from 'react'
import './App.css'
import ActivityForm, { type ActivityDraft } from './components/ActivityForm'
import ActivityPlanner from './components/ActivityPlanner'
import GoalsSection from './components/GoalsSection'
import Header from './components/Header'
import HobbyGoalsSection from './components/HobbyGoalsSection'
import PreferencesSection from './components/PreferencesSection'
import RecommendationsSection from './components/RecommendationsSection'
import Summary from './components/Summary'
import { generateRecommendations } from './services/recommendationService'
import {
  loadActivities,
  loadGoals,
  loadHobbyGoals,
  loadIgnoredRecommendationIds,
  loadPreferences,
  loadRecommendations,
  saveActivities,
  saveGoals,
  saveHobbyGoals,
  saveIgnoredRecommendationIds,
  savePreferences,
  saveRecommendations,
} from './services/storageService'
import type {
  Activity,
  ActivityCategory,
  Day,
  HobbyLearningGoal,
  LongTermGoal,
  Recommendation,
  RecommendationCategory,
  UserPreferences,
} from './types'

const DEFAULT_PREFERENCES: UserPreferences = {
  location: '',
  interests: [],
  budgetPreference: 'Low',
  travelRadiusKm: 10,
  weekendVibe: 'Balanced',
}

const createBlankActivityDraft = (day: Day = 'Saturday'): ActivityDraft => ({
  title: '',
  day,
  startTime: '10:00',
  endTime: '',
  location: '',
  category: 'Other',
  estimatedCost: 0,
  notes: '',
})

const mapRecommendationCategoryToActivityCategory = (
  recommendationCategory: RecommendationCategory,
): ActivityCategory => {
  const categoryMap: Partial<Record<RecommendationCategory, ActivityCategory>> = {
    Food: 'Food',
    Adventure: 'Outdoors',
    Learning: 'Learning',
    Fitness: 'Fitness',
    Art: 'Creative',
    Community: 'Community',
    Career: 'Career',
    Rest: 'Rest',
    Sports: 'Fitness',
    Workshop: 'Learning',
    Movies: 'Event',
    Music: 'Event',
    Theatre: 'Event',
    Comedy: 'Event',
  }

  return categoryMap[recommendationCategory] ?? 'Event'
}

const mapRecommendationToActivityDraft = (recommendation: Recommendation, day?: Day): ActivityDraft => ({
  title: recommendation.title,
  day: day ?? recommendation.suggestedDay,
  startTime: recommendation.suggestedStartTime,
  endTime: recommendation.suggestedEndTime,
  location: `${recommendation.venue}, ${recommendation.location}`,
  category: mapRecommendationCategoryToActivityCategory(recommendation.category),
  estimatedCost: recommendation.estimatedCost,
  notes: recommendation.reason,
  sourceRecommendationId: recommendation.id,
  linkedGoalId: recommendation.matchedGoalId,
  linkedHobbyGoalId: recommendation.matchedHobbyGoalId,
  recommendationType: recommendation.recommendationType,
  bookingUrl: recommendation.bookingUrl,
})

interface ActivityFormState {
  mode: 'create' | 'edit' | 'customize'
  editingActivityId?: string
  initialValue: ActivityDraft
}

function App() {
  const [preferences, setPreferences] = useState<UserPreferences>(() =>
    loadPreferences(DEFAULT_PREFERENCES),
  )
  const [goals, setGoals] = useState<LongTermGoal[]>(() => loadGoals())
  const [hobbyGoals, setHobbyGoals] = useState<HobbyLearningGoal[]>(() => loadHobbyGoals())
  const [activities, setActivities] = useState<Activity[]>(() => loadActivities())
  const [recommendations, setRecommendations] = useState<Recommendation[]>(() =>
    loadRecommendations(),
  )
  const [ignoredRecommendationIds, setIgnoredRecommendationIds] = useState<string[]>(() =>
    loadIgnoredRecommendationIds(),
  )
  const [isGeneratingRecommendations, setIsGeneratingRecommendations] = useState(false)
  const [activityFormState, setActivityFormState] = useState<ActivityFormState | null>(null)

  useEffect(() => {
    savePreferences(preferences)
  }, [preferences])

  useEffect(() => {
    saveGoals(goals)
  }, [goals])

  useEffect(() => {
    saveHobbyGoals(hobbyGoals)
  }, [hobbyGoals])

  useEffect(() => {
    saveActivities(activities)
  }, [activities])

  useEffect(() => {
    saveRecommendations(recommendations)
  }, [recommendations])

  useEffect(() => {
    saveIgnoredRecommendationIds(ignoredRecommendationIds)
  }, [ignoredRecommendationIds])

  const visibleRecommendations = useMemo(
    () =>
      recommendations
        .filter((recommendation) => !ignoredRecommendationIds.includes(recommendation.id))
        .sort((first, second) => second.score - first.score),
    [ignoredRecommendationIds, recommendations],
  )

  const handleGenerateRecommendations = async (): Promise<void> => {
    setIsGeneratingRecommendations(true)

    try {
      const generatedRecommendations = await generateRecommendations({
        preferences,
        goals,
        hobbyGoals,
        ignoredRecommendationIds,
      })

      setRecommendations(generatedRecommendations)
    } finally {
      setIsGeneratingRecommendations(false)
    }
  }

  const addRecommendationToDay = (recommendation: Recommendation, day: Day): void => {
    const activity = mapRecommendationToActivityDraft(recommendation, day)

    setActivities((previousActivities) => [
      ...previousActivities,
      {
        ...activity,
        id: crypto.randomUUID(),
        completed: false,
        endTime: activity.endTime || undefined,
      },
    ])
  }

  const openCustomizeRecommendation = (recommendation: Recommendation): void => {
    setActivityFormState({
      mode: 'customize',
      initialValue: mapRecommendationToActivityDraft(recommendation),
    })
  }

  const ignoreRecommendation = (recommendationId: string): void => {
    setIgnoredRecommendationIds((previousIds) => {
      if (previousIds.includes(recommendationId)) {
        return previousIds
      }

      return [...previousIds, recommendationId]
    })

    setRecommendations((previousRecommendations) =>
      previousRecommendations.filter((recommendation) => recommendation.id !== recommendationId),
    )
  }

  const openCreateActivity = (): void => {
    setActivityFormState({
      mode: 'create',
      initialValue: createBlankActivityDraft('Saturday'),
    })
  }

  const openEditActivity = (activity: Activity): void => {
    setActivityFormState({
      mode: 'edit',
      editingActivityId: activity.id,
      initialValue: {
        title: activity.title,
        day: activity.day,
        startTime: activity.startTime,
        endTime: activity.endTime ?? '',
        location: activity.location,
        category: activity.category,
        estimatedCost: activity.estimatedCost,
        notes: activity.notes,
        sourceRecommendationId: activity.sourceRecommendationId,
        linkedGoalId: activity.linkedGoalId,
        linkedHobbyGoalId: activity.linkedHobbyGoalId,
        recommendationType: activity.recommendationType,
        bookingUrl: activity.bookingUrl,
      },
    })
  }

  const handleSubmitActivity = (draft: ActivityDraft): void => {
    if (activityFormState?.mode === 'edit' && activityFormState.editingActivityId) {
      setActivities((previousActivities) =>
        previousActivities.map((activity) =>
          activity.id === activityFormState.editingActivityId
            ? {
                ...activity,
                ...draft,
                endTime: draft.endTime || undefined,
              }
            : activity,
        ),
      )
    } else {
      setActivities((previousActivities) => [
        ...previousActivities,
        {
          ...draft,
          id: crypto.randomUUID(),
          completed: false,
          endTime: draft.endTime || undefined,
        },
      ])
    }

    setActivityFormState(null)
  }

  const handleDeleteActivity = (activityId: string): void => {
    setActivities((previousActivities) =>
      previousActivities.filter((activity) => activity.id !== activityId),
    )

    if (activityFormState?.editingActivityId === activityId) {
      setActivityFormState(null)
    }
  }

  const handleToggleActivityDone = (activityId: string): void => {
    setActivities((previousActivities) =>
      previousActivities.map((activity) =>
        activity.id === activityId ? { ...activity, completed: !activity.completed } : activity,
      ),
    )
  }

  const handleClearWeekendPlan = (): void => {
    setActivities([])
    setActivityFormState(null)
  }

  const activityFormHeading =
    activityFormState?.mode === 'edit'
      ? 'Edit Activity'
      : activityFormState?.mode === 'customize'
        ? 'Customize Recommendation'
        : 'Create Custom Activity'

  const activityFormSubmitLabel =
    activityFormState?.mode === 'edit'
      ? 'Update Activity'
      : activityFormState?.mode === 'customize'
        ? 'Save Customized Activity'
        : 'Save Activity'

  return (
    <div className="app-container">
      <Header />

      <main className="main-layout">
        <PreferencesSection preferences={preferences} onChange={setPreferences} />
        <GoalsSection goals={goals} onChange={setGoals} />
        <HobbyGoalsSection hobbyGoals={hobbyGoals} onChange={setHobbyGoals} />

        <RecommendationsSection
          recommendations={visibleRecommendations}
          goals={goals}
          hobbyGoals={hobbyGoals}
          onGenerate={handleGenerateRecommendations}
          onAddToPlan={addRecommendationToDay}
          onCustomize={openCustomizeRecommendation}
          onIgnore={ignoreRecommendation}
          isGenerating={isGeneratingRecommendations}
        />

        <ActivityPlanner
          activities={activities}
          onAddCustom={openCreateActivity}
          onEditActivity={openEditActivity}
          onDeleteActivity={handleDeleteActivity}
          onToggleDone={handleToggleActivityDone}
          onClearPlan={handleClearWeekendPlan}
        />

        {activityFormState ? (
          <ActivityForm
            initialValue={activityFormState.initialValue}
            onSubmit={handleSubmitActivity}
            onCancel={() => setActivityFormState(null)}
            submitLabel={activityFormSubmitLabel}
            heading={activityFormHeading}
          />
        ) : null}

        <Summary activities={activities} />
      </main>
    </div>
  )
}

export default App
