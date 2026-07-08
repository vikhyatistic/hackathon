import { useEffect, useState } from 'react'
import { LEARNING_STYLE_OPTIONS, SKILL_LEVEL_OPTIONS } from '../types'
import type { HobbyLearningGoal } from '../types'

export type HobbyGoalDraft = Omit<HobbyLearningGoal, 'id'>

interface HobbyGoalFormProps {
  initialValue: HobbyGoalDraft
  onSave: (value: HobbyGoalDraft) => void
  onCancel?: () => void
  submitLabel: string
}

function HobbyGoalForm({ initialValue, onSave, onCancel, submitLabel }: HobbyGoalFormProps) {
  const [form, setForm] = useState<HobbyGoalDraft>(initialValue)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(initialValue)
    setError('')
  }, [initialValue])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault()

    if (!form.hobbyName.trim()) {
      setError('Hobby name is required.')
      return
    }

    setError('')
    onSave({
      ...form,
      hobbyName: form.hobbyName.trim(),
      weeklyPracticeHours: Number(form.weeklyPracticeHours) || 0,
      preferredSessionMinutes: Number(form.preferredSessionMinutes) || 30,
    })
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label className="field">
        <span>Hobby name</span>
        <input
          type="text"
          value={form.hobbyName}
          onChange={(event) => setForm({ ...form, hobbyName: event.target.value })}
          placeholder="e.g. Guitar"
        />
      </label>

      <label className="field">
        <span>Current level</span>
        <select
          value={form.currentLevel}
          onChange={(event) =>
            setForm({ ...form, currentLevel: event.target.value as HobbyGoalDraft['currentLevel'] })
          }
        >
          {SKILL_LEVEL_OPTIONS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Target level</span>
        <select
          value={form.targetLevel}
          onChange={(event) =>
            setForm({ ...form, targetLevel: event.target.value as HobbyGoalDraft['targetLevel'] })
          }
        >
          {SKILL_LEVEL_OPTIONS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Learning style</span>
        <select
          value={form.learningStyle}
          onChange={(event) =>
            setForm({ ...form, learningStyle: event.target.value as HobbyGoalDraft['learningStyle'] })
          }
        >
          {LEARNING_STYLE_OPTIONS.map((style) => (
            <option key={style} value={style}>
              {style}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Weekly practice hours</span>
        <input
          type="number"
          min="0"
          step="0.5"
          value={form.weeklyPracticeHours}
          onChange={(event) => setForm({ ...form, weeklyPracticeHours: Number(event.target.value) })}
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

      <label className="checkbox-field field-full">
        <input
          type="checkbox"
          checked={form.wantsCommunityEvents}
          onChange={(event) => setForm({ ...form, wantsCommunityEvents: event.target.checked })}
        />
        <span>Wants community events</span>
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

export default HobbyGoalForm
