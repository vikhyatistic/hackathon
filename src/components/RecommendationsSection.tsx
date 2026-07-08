import { useMemo, useState } from 'react'
import EmptyState from './EmptyState'
import RecommendationCard from './RecommendationCard'
import {
  RECOMMENDATION_CATEGORY_OPTIONS,
  RECOMMENDATION_TAB_OPTIONS,
  SOURCE_FILTER_OPTIONS,
} from '../types'
import type {
  Day,
  HobbyLearningGoal,
  LongTermGoal,
  Recommendation,
  RecommendationCategory,
  RecommendationTab,
  SourceFilter,
} from '../types'

interface RecommendationsSectionProps {
  recommendations: Recommendation[]
  goals: LongTermGoal[]
  hobbyGoals: HobbyLearningGoal[]
  onGenerate: () => void
  onAddToPlan: (recommendation: Recommendation, day: Day) => void
  onCustomize: (recommendation: Recommendation) => void
  onIgnore: (recommendationId: string) => void
  isGenerating: boolean
}

const getTabFilteredRecommendations = (
  tab: RecommendationTab,
  recommendations: Recommendation[],
): Recommendation[] => {
  if (tab === 'For You') {
    return recommendations
  }

  if (tab === 'Goal Progress') {
    return recommendations.filter((recommendation) => recommendation.recommendationType === 'Goal Progress')
  }

  if (tab === 'Community Events') {
    return recommendations.filter((recommendation) => recommendation.recommendationType === 'Community Event')
  }

  if (tab === 'Ongoing Events') {
    return recommendations.filter((recommendation) => recommendation.recommendationType === 'Ongoing Event')
  }

  return recommendations.filter((recommendation) => recommendation.recommendationType === 'Rest')
}

function RecommendationsSection({
  recommendations,
  goals,
  hobbyGoals,
  onGenerate,
  onAddToPlan,
  onCustomize,
  onIgnore,
  isGenerating,
}: RecommendationsSectionProps) {
  const [activeTab, setActiveTab] = useState<RecommendationTab>('For You')
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('All')
  const [categoryFilter, setCategoryFilter] = useState<'All' | RecommendationCategory>('All')

  const goalMap = useMemo(
    () =>
      goals.reduce<Record<string, string>>((accumulator, goal) => {
        accumulator[goal.id] = goal.title
        return accumulator
      }, {}),
    [goals],
  )

  const hobbyMap = useMemo(
    () =>
      hobbyGoals.reduce<Record<string, string>>((accumulator, goal) => {
        accumulator[goal.id] = goal.hobbyName
        return accumulator
      }, {}),
    [hobbyGoals],
  )

  const visibleRecommendations = useMemo(() => {
    const byTab = getTabFilteredRecommendations(activeTab, recommendations)

    const bySource =
      sourceFilter === 'All'
        ? byTab
        : byTab.filter((recommendation) => recommendation.sourceLabel === sourceFilter)

    const byCategory =
      categoryFilter === 'All'
        ? bySource
        : bySource.filter((recommendation) => recommendation.category === categoryFilter)

    return byCategory.slice(0, 12)
  }, [activeTab, categoryFilter, recommendations, sourceFilter])

  return (
    <section className="card section" aria-labelledby="recommendations-heading">
      <div className="section-heading with-actions">
        <h2 id="recommendations-heading">Recommendations</h2>
        <button type="button" onClick={onGenerate} disabled={isGenerating}>
          {isGenerating ? 'Generating...' : 'Generate Recommendations'}
        </button>
      </div>

      <div className="tabs" role="tablist" aria-label="Recommendation tabs">
        {RECOMMENDATION_TAB_OPTIONS.map((tab) => (
          <button
            type="button"
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={activeTab === tab ? 'tab-active' : 'tab'}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="filters-row">
        <label className="field">
          <span>Source</span>
          <select
            value={sourceFilter}
            onChange={(event) => setSourceFilter(event.target.value as SourceFilter)}
          >
            {SOURCE_FILTER_OPTIONS.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Category</span>
          <select
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value as 'All' | RecommendationCategory)
            }
          >
            <option value="All">All</option>
            {RECOMMENDATION_CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      {recommendations.length === 0 ? (
        <EmptyState
          title="No recommendations generated yet"
          description="Generate recommendations after setting preferences and goals."
        />
      ) : visibleRecommendations.length === 0 ? (
        <EmptyState
          title="No recommendations in this tab"
          description="Try a different tab or adjust source/category filters."
        />
      ) : (
        <div className="recommendations-grid">
          {visibleRecommendations.map((recommendation) => (
            <RecommendationCard
              key={recommendation.id}
              recommendation={recommendation}
              matchedGoalTitle={
                recommendation.matchedGoalId ? goalMap[recommendation.matchedGoalId] : undefined
              }
              matchedHobbyTitle={
                recommendation.matchedHobbyGoalId ? hobbyMap[recommendation.matchedHobbyGoalId] : undefined
              }
              onAddToDay={(day) => onAddToPlan(recommendation, day)}
              onCustomize={() => onCustomize(recommendation)}
              onIgnore={() => onIgnore(recommendation.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default RecommendationsSection
