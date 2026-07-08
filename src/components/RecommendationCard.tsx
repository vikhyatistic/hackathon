import type { Day, Recommendation } from '../types'

interface RecommendationCardProps {
  recommendation: Recommendation
  matchedGoalTitle?: string
  matchedHobbyTitle?: string
  onAddToDay: (day: Day) => void
  onCustomize: () => void
  onIgnore: () => void
}

function RecommendationCard({
  recommendation,
  matchedGoalTitle,
  matchedHobbyTitle,
  onAddToDay,
  onCustomize,
  onIgnore,
}: RecommendationCardProps) {
  return (
    <article className="recommendation-card">
      <div className="recommendation-card-top">
        <h3>{recommendation.title}</h3>
        <span className="score-pill">Score: {recommendation.score}</span>
      </div>

      <div className="recommendation-meta">
        <span className="badge">{recommendation.recommendationType}</span>
        <span className="badge badge-light">{recommendation.sourceLabel}</span>
        <span className="badge badge-light">{recommendation.category}</span>
      </div>

      <p>
        <strong>Venue:</strong> {recommendation.venue}, {recommendation.location}
      </p>
      <p>
        <strong>Suggested:</strong> {recommendation.suggestedDay} · {recommendation.suggestedStartTime}
        {recommendation.suggestedEndTime ? ` - ${recommendation.suggestedEndTime}` : ''}
      </p>
      <p>
        <strong>Duration:</strong> {recommendation.estimatedDurationMinutes} min
      </p>
      <p>
        <strong>Price:</strong> {recommendation.priceText}
      </p>
      <p>
        <strong>Reason:</strong> {recommendation.reason}
      </p>

      {matchedGoalTitle ? (
        <p>
          <strong>Matched goal:</strong> {matchedGoalTitle}
        </p>
      ) : null}

      {matchedHobbyTitle ? (
        <p>
          <strong>Matched hobby goal:</strong> {matchedHobbyTitle}
        </p>
      ) : null}

      <div className="button-row wrap">
        <button type="button" onClick={() => onAddToDay('Saturday')}>
          Add to Saturday
        </button>
        <button type="button" onClick={() => onAddToDay('Sunday')}>
          Add to Sunday
        </button>
        <button type="button" className="secondary-button" onClick={onCustomize}>
          Customize
        </button>
        <button type="button" className="secondary-button" onClick={onIgnore}>
          Not interested
        </button>
        {recommendation.bookingUrl ? (
          <a className="link-button" href={recommendation.bookingUrl} target="_blank" rel="noreferrer">
            Open booking page
          </a>
        ) : null}
      </div>
    </article>
  )
}

export default RecommendationCard
