import ActivityCard from './ActivityCard'
import EmptyState from './EmptyState'
import type { Activity } from '../types'

interface ActivityPlannerProps {
  activities: Activity[]
  onAddCustom: () => void
  onEditActivity: (activity: Activity) => void
  onDeleteActivity: (activityId: string) => void
  onToggleDone: (activityId: string) => void
  onClearPlan: () => void
}

const sortByStartTime = (activities: Activity[]): Activity[] =>
  [...activities].sort((first, second) => first.startTime.localeCompare(second.startTime))

function ActivityPlanner({
  activities,
  onAddCustom,
  onEditActivity,
  onDeleteActivity,
  onToggleDone,
  onClearPlan,
}: ActivityPlannerProps) {
  const saturdayActivities = sortByStartTime(
    activities.filter((activity) => activity.day === 'Saturday'),
  )
  const sundayActivities = sortByStartTime(activities.filter((activity) => activity.day === 'Sunday'))

  return (
    <section className="card section" aria-labelledby="activity-planner-heading">
      <div className="section-heading with-actions">
        <h2 id="activity-planner-heading">Activity Planner</h2>
        <div className="button-row">
          <button type="button" onClick={onAddCustom}>
            Add Custom Activity
          </button>
          <button type="button" className="secondary-button" onClick={onClearPlan}>
            Clear Weekend Plan
          </button>
        </div>
      </div>

      <div className="planner-columns">
        <div className="planner-column">
          <h3>Saturday</h3>
          {saturdayActivities.length === 0 ? (
            <EmptyState
              title="No activities planned for Saturday"
              description="Add recommendations or create a custom activity."
            />
          ) : (
            <div className="stack-list">
              {saturdayActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onEdit={() => onEditActivity(activity)}
                  onDelete={() => onDeleteActivity(activity.id)}
                  onToggleDone={() => onToggleDone(activity.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="planner-column">
          <h3>Sunday</h3>
          {sundayActivities.length === 0 ? (
            <EmptyState
              title="No activities planned for Sunday"
              description="Add recommendations or create a custom activity."
            />
          ) : (
            <div className="stack-list">
              {sundayActivities.map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onEdit={() => onEditActivity(activity)}
                  onDelete={() => onDeleteActivity(activity.id)}
                  onToggleDone={() => onToggleDone(activity.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default ActivityPlanner
