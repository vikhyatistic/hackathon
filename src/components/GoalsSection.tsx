import { useMemo, useState } from 'react'
import EmptyState from './EmptyState'
import LongTermGoalForm, { type LongTermGoalDraft } from './LongTermGoalForm'
import type { LongTermGoal } from '../types'

interface GoalsSectionProps {
  goals: LongTermGoal[]
  onChange: (goals: LongTermGoal[]) => void
}

const createGoalDraft = (): LongTermGoalDraft => ({
  title: '',
  category: 'Career',
  priority: 'Medium',
  targetDate: '',
  weeklyHours: 2,
  preferredSessionMinutes: 60,
  notes: '',
})

function GoalsSection({ goals, onChange }: GoalsSectionProps) {
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const editingGoal = useMemo(
    () => goals.find((goal) => goal.id === editingGoalId) ?? null,
    [editingGoalId, goals],
  )

  const handleCreate = (draft: LongTermGoalDraft): void => {
    const goal: LongTermGoal = {
      ...draft,
      id: crypto.randomUUID(),
    }

    onChange([...goals, goal])
    setIsCreating(false)
  }

  const handleUpdate = (draft: LongTermGoalDraft): void => {
    if (!editingGoalId) {
      return
    }

    onChange(goals.map((goal) => (goal.id === editingGoalId ? { ...goal, ...draft } : goal)))
    setEditingGoalId(null)
  }

  const handleDelete = (goalId: string): void => {
    onChange(goals.filter((goal) => goal.id !== goalId))

    if (editingGoalId === goalId) {
      setEditingGoalId(null)
    }
  }

  return (
    <section className="card section" aria-labelledby="goals-heading">
      <div className="section-heading with-actions">
        <h2 id="goals-heading">Long-Term Goals</h2>
        {!isCreating ? (
          <button type="button" onClick={() => setIsCreating(true)}>
            Add Goal
          </button>
        ) : null}
      </div>

      {goals.length === 0 ? (
        <EmptyState
          title="No goals yet"
          description="Add goals like getting fitter, building a side project, or improving public speaking."
        />
      ) : (
        <div className="stack-list">
          {goals.map((goal) => (
            <article key={goal.id} className="list-card">
              <div className="list-card-header">
                <h3>{goal.title}</h3>
                <div className="button-row">
                  <button type="button" className="secondary-button" onClick={() => setEditingGoalId(goal.id)}>
                    Edit
                  </button>
                  <button type="button" className="danger-button" onClick={() => handleDelete(goal.id)}>
                    Delete
                  </button>
                </div>
              </div>
              <p>
                <strong>Category:</strong> {goal.category} · <strong>Priority:</strong> {goal.priority}
              </p>
              <p>
                <strong>Target date:</strong> {goal.targetDate || 'Not set'} · <strong>Weekly hours:</strong>{' '}
                {goal.weeklyHours}
              </p>
              <p>
                <strong>Session length:</strong> {goal.preferredSessionMinutes} min
              </p>
              {goal.notes ? <p>{goal.notes}</p> : null}
            </article>
          ))}
        </div>
      )}

      {isCreating ? (
        <div className="nested-card">
          <h3>Add long-term goal</h3>
          <LongTermGoalForm
            initialValue={createGoalDraft()}
            onSave={handleCreate}
            onCancel={() => setIsCreating(false)}
            submitLabel="Save Goal"
          />
        </div>
      ) : null}

      {editingGoal ? (
        <div className="nested-card">
          <h3>Edit goal</h3>
          <LongTermGoalForm
            initialValue={{
              title: editingGoal.title,
              category: editingGoal.category,
              priority: editingGoal.priority,
              targetDate: editingGoal.targetDate,
              weeklyHours: editingGoal.weeklyHours,
              preferredSessionMinutes: editingGoal.preferredSessionMinutes,
              notes: editingGoal.notes,
            }}
            onSave={handleUpdate}
            onCancel={() => setEditingGoalId(null)}
            submitLabel="Update Goal"
          />
        </div>
      ) : null}
    </section>
  )
}

export default GoalsSection
