import type { Activity } from '../types'

interface SummaryProps {
  activities: Activity[]
}

function Summary({ activities }: SummaryProps) {
  const totalPlannedActivities = activities.length
  const completedActivities = activities.filter((activity) => activity.completed).length
  const estimatedTotalCost = activities.reduce((sum, activity) => sum + activity.estimatedCost, 0)
  const saturdayCount = activities.filter((activity) => activity.day === 'Saturday').length
  const sundayCount = activities.filter((activity) => activity.day === 'Sunday').length
  const goalRelatedCount = activities.filter(
    (activity) => Boolean(activity.linkedGoalId || activity.linkedHobbyGoalId),
  ).length
  const eventActivitiesCount = activities.filter(
    (activity) =>
      activity.category === 'Event' ||
      activity.recommendationType === 'Ongoing Event' ||
      activity.recommendationType === 'Community Event' ||
      Boolean(activity.bookingUrl),
  ).length

  return (
    <section className="card section" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Summary</h2>
      <div className="summary-grid">
        <article className="summary-item">
          <h3>{totalPlannedActivities}</h3>
          <p>Total planned activities</p>
        </article>
        <article className="summary-item">
          <h3>{completedActivities}</h3>
          <p>Completed activities</p>
        </article>
        <article className="summary-item">
          <h3>INR {estimatedTotalCost.toFixed(0)}</h3>
          <p>Estimated total cost</p>
        </article>
        <article className="summary-item">
          <h3>{saturdayCount}</h3>
          <p>Saturday activity count</p>
        </article>
        <article className="summary-item">
          <h3>{sundayCount}</h3>
          <p>Sunday activity count</p>
        </article>
        <article className="summary-item">
          <h3>{goalRelatedCount}</h3>
          <p>Goal-related activities count</p>
        </article>
        <article className="summary-item">
          <h3>{eventActivitiesCount}</h3>
          <p>Event activities count</p>
        </article>
      </div>
    </section>
  )
}

export default Summary
