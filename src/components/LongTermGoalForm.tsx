import { useEffect, useState } from 'react'
import { GOAL_CATEGORY_OPTIONS, GOAL_PRIORITY_OPTIONS } from '../types'
import type { LongTermGoal } from '../types'

export type LongTermGoalDraft = Omit<LongTermGoal, 'id'>

interface LongTermGoalFormProps {
  initialValue: LongTermGoalDraft
  onSave: (value: LongTermGoalDraft) => void
  onCancel?: () => void
  submitLabel: string
}

function LongTermGoalForm({ initialValue, onSave, onCancel, submitLabel }: LongTermGoalFormProps) {
  const [form, setForm] = useState<LongTermGoalDraft>(initialValue)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(initialValue)
    setError('')
  }, [initialValue])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault()

    if (!form.title.trim()) {
      setError('Title is required.')
      return
    }

    setError('')
    onSave({
      ...form,
      title: form.title.trim(),
      weeklyHours: Number(form.weeklyHours) || 0,
      preferredSessionMinutes: Number(form.preferredSessionMinutes) || 30,
      notes: form.notes.trim(),
    })
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field">
        <span>Title</span>
        <input
          type="text"
          value={form.title}
          onChange={(event) => setForm({ ...form, title: event.target.value })}
          placeholder="e.g. Build a side project"
        />
      </label>

      <label className="field">
        <span>Category</span>
        <select
          value={form.category}
          onChange={(event) =>
            setForm({ ...form, category: event.target.value as LongTermGoalDraft['category'] })
          }
        >
          {GOAL_CATEGORY_OPTIONS.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Priority</span>
        <select
          value={form.priority}
          onChange={(event) =>
            setForm({ ...form, priority: event.target.value as LongTermGoalDraft['priority'] })
          }
        >
          {GOAL_PRIORITY_OPTIONS.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Target date</span>
        <input
          type="date"
          value={form.targetDate}
          onChange={(event) => setForm({ ...form, targetDate: event.target.value })}
        />
      </label>

      <label className="field">
        <span>Weekly time commitment (hours)</span>
        <input
          type="number"
          min="0"
          step="0.5"
          value={form.weeklyHours}
          onChange={(event) => setForm({ ...form, weeklyHours: Number(event.target.value) })}
        />
      </label>

      <label className="field">
        <span>Preferred session length (minutes)</span>
        <input
          type="number"
          min="15"
          step="15"
          value={form.preferredSessionMinutes}
          onChange={(event) => setForm({ ...form, preferredSessionMinutes: Number(event.target.value) })}
        />
      </label>

      <label className="field field-full">
        <span>Notes</span>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(event) => setForm({ ...form, notes: event.target.value })}
          placeholder="Optional context"
        />
      </label>

      {error ? <p className="error-text">{error}</p> : null}

      <div className="button-row">
        <button type="submit">{submitLabel}</button>
        {onCancel ? (
          <button type="button" className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
        ) : null}
      </div>
    </form>
  )
}

export default LongTermGoalForm
