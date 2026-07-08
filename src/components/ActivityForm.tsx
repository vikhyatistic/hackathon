import { useEffect, useState } from 'react'
import { ACTIVITY_CATEGORY_OPTIONS, DAY_OPTIONS } from '../types'
import type { Activity, ActivityCategory, Day } from '../types'

export interface ActivityDraft {
  title: string
  day: Day
  startTime: string
  endTime: string
  location: string
  category: ActivityCategory
  estimatedCost: number
  notes: string
  sourceRecommendationId?: string
  linkedGoalId?: string
  linkedHobbyGoalId?: string
  recommendationType?: Activity['recommendationType']
  bookingUrl?: string
}

interface ActivityFormProps {
  initialValue: ActivityDraft
  onSubmit: (value: ActivityDraft) => void
  onCancel?: () => void
  submitLabel: string
  heading: string
}

interface FormErrors {
  title?: string
  day?: string
  startTime?: string
  estimatedCost?: string
}

function ActivityForm({ initialValue, onSubmit, onCancel, submitLabel, heading }: ActivityFormProps) {
  const [form, setForm] = useState<ActivityDraft>(initialValue)
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    setForm(initialValue)
    setErrors({})
  }, [initialValue])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault()

    const nextErrors: FormErrors = {}

    if (!form.title.trim()) {
      nextErrors.title = 'Title is required.'
    }

    if (!form.day) {
      nextErrors.day = 'Day is required.'
    }

    if (!form.startTime) {
      nextErrors.startTime = 'Start time is required.'
    }

    if (form.estimatedCost < 0) {
      nextErrors.estimatedCost = 'Estimated cost should be 0 or greater.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onSubmit({
      ...form,
      title: form.title.trim(),
      location: form.location.trim(),
      notes: form.notes.trim(),
      estimatedCost: Number(form.estimatedCost) || 0,
    })
  }

  return (
    <section className="card section" aria-labelledby="activity-form-heading">
      <h2 id="activity-form-heading">{heading}</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label className="field">
          <span>Title</span>
          <input
            type="text"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="e.g. Morning run"
          />
          {errors.title ? <small className="error-text">{errors.title}</small> : null}
        </label>

        <label className="field">
          <span>Day</span>
          <select
            value={form.day}
            onChange={(event) => setForm({ ...form, day: event.target.value as Day })}
          >
            {DAY_OPTIONS.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
          {errors.day ? <small className="error-text">{errors.day}</small> : null}
        </label>

        <label className="field">
          <span>Start time</span>
          <input
            type="time"
            value={form.startTime}
            onChange={(event) => setForm({ ...form, startTime: event.target.value })}
          />
          {errors.startTime ? <small className="error-text">{errors.startTime}</small> : null}
        </label>

        <label className="field">
          <span>End time (optional)</span>
          <input
            type="time"
            value={form.endTime}
            onChange={(event) => setForm({ ...form, endTime: event.target.value })}
          />
        </label>

        <label className="field">
          <span>Location</span>
          <input
            type="text"
            value={form.location}
            onChange={(event) => setForm({ ...form, location: event.target.value })}
            placeholder="Venue / area"
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select
            value={form.category}
            onChange={(event) =>
              setForm({ ...form, category: event.target.value as ActivityCategory })
            }
          >
            {ACTIVITY_CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Estimated cost</span>
          <input
            type="number"
            min="0"
            value={form.estimatedCost}
            onChange={(event) => setForm({ ...form, estimatedCost: Number(event.target.value) })}
          />
          {errors.estimatedCost ? <small className="error-text">{errors.estimatedCost}</small> : null}
        </label>

        <label className="field field-full">
          <span>Notes</span>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            placeholder="Optional details"
          />
        </label>

        <div className="button-row">
          <button type="submit">{submitLabel}</button>
          {onCancel ? (
            <button type="button" className="secondary-button" onClick={onCancel}>
              Cancel
            </button>
          ) : null}
        </div>
      </form>
    </section>
  )
}

export default ActivityForm
