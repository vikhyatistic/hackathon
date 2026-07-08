import type { Activity } from '../types'

interface ActivityCardProps {
  activity: Activity
  onEdit: () => void
  onDelete: () => void
  onToggleDone: () => void
}

function ActivityCard({ activity, onEdit, onDelete, onToggleDone }: ActivityCardProps) {
  return (
    <article className={`activity-card ${activity.completed ? 'activity-complete' : ''}`}>
      <div className="list-card-header">
        <h4>{activity.title}</h4>
        <div className="button-row">
          <button type="button" className="secondary-button" onClick={onEdit}>
            Edit
          </button>
          <button type="button" className="danger-button" onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>

      <p>
        <strong>Time:</strong> {activity.startTime}
        {activity.endTime ? ` - ${activity.endTime}` : ''}
      </p>
      <p>
        <strong>Location:</strong> {activity.location || 'Flexible'}
      </p>
      <p>
        <strong>Category:</strong> {activity.category} · <strong>Estimated cost:</strong> INR{' '}
        {activity.estimatedCost}
      </p>
      {activity.notes ? <p>{activity.notes}</p> : null}

      <label className="checkbox-field">
        <input type="checkbox" checked={activity.completed} onChange={onToggleDone} />
        <span>Mark as done</span>
      </label>
    </article>
  )
}

export default ActivityCard
