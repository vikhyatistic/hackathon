import { useMemo, useState } from 'react'
import EmptyState from './EmptyState'
import HobbyGoalForm, { type HobbyGoalDraft } from './HobbyGoalForm'
import type { HobbyLearningGoal } from '../types'

interface HobbyGoalsSectionProps {
  hobbyGoals: HobbyLearningGoal[]
  onChange: (goals: HobbyLearningGoal[]) => void
}

const createHobbyDraft = (): HobbyGoalDraft => ({
  hobbyName: '',
  currentLevel: 'Beginner',
  targetLevel: 'Intermediate',
  learningStyle: 'Mixed',
  weeklyPracticeHours: 2,
  preferredSessionMinutes: 60,
  wantsCommunityEvents: true,
})

function HobbyGoalsSection({ hobbyGoals, onChange }: HobbyGoalsSectionProps) {
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const editingGoal = useMemo(
    () => hobbyGoals.find((goal) => goal.id === editingGoalId) ?? null,
    [editingGoalId, hobbyGoals],
  )

  const handleCreate = (draft: HobbyGoalDraft): void => {
    onChange([
      ...hobbyGoals,
      {
        ...draft,
        id: crypto.randomUUID(),
      },
    ])
    setIsCreating(false)
  }

  const handleUpdate = (draft: HobbyGoalDraft): void => {
    if (!editingGoalId) {
      return
    }

    onChange(hobbyGoals.map((goal) => (goal.id === editingGoalId ? { ...goal, ...draft } : goal)))
    setEditingGoalId(null)
  }

  const handleDelete = (goalId: string): void => {
    onChange(hobbyGoals.filter((goal) => goal.id !== goalId))

    if (editingGoalId === goalId) {
      setEditingGoalId(null)
    }
  }

  return (
    <section className="card section" aria-labelledby="hobby-goals-heading">
      <div className="section-heading with-actions">
        <h2 id="hobby-goals-heading">Hobby Learning Goals</h2>
        {!isCreating ? (
          <button type="button" onClick={() => setIsCreating(true)}>
            Add Hobby Goal
          </button>
        ) : null}
      </div>

      {hobbyGoals.length === 0 ? (
        <EmptyState
          title="No hobby learning goals yet"
          description="Add hobby goals like guitar, photography, coding, or dancing to personalize learning blocks."
        />
      ) : (
        <div className="stack-list">
          {hobbyGoals.map((goal) => (
            <article key={goal.id} className="list-card">
              <div className="list-card-header">
                <h3>{goal.hobbyName}</h3>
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
                <strong>Level:</strong> {goal.currentLevel} → {goal.targetLevel}
              </p>
              <p>
                <strong>Learning style:</strong> {goal.learningStyle} · <strong>Weekly hours:</strong>{' '}
                {goal.weeklyPracticeHours}
              </p>
              <p>
                <strong>Session length:</strong> {goal.preferredSessionMinutes} min ·{' '}
                <strong>Community events:</strong> {goal.wantsCommunityEvents ? 'Yes' : 'No'}
              </p>
            </article>
          ))}
        </div>
      )}

      {isCreating ? (
        <div className="nested-card">
          <h3>Add hobby learning goal</h3>
          <HobbyGoalForm
            initialValue={createHobbyDraft()}
            onSave={handleCreate}
            onCancel={() => setIsCreating(false)}
            submitLabel="Save Hobby Goal"
          />
        </div>
      ) : null}

      {editingGoal ? (
        <div className="nested-card">
          <h3>Edit hobby learning goal</h3>
          <HobbyGoalForm
            initialValue={{
              hobbyName: editingGoal.hobbyName,
              currentLevel: editingGoal.currentLevel,
              targetLevel: editingGoal.targetLevel,
              learningStyle: editingGoal.learningStyle,
              weeklyPracticeHours: editingGoal.weeklyPracticeHours,
              preferredSessionMinutes: editingGoal.preferredSessionMinutes,
              wantsCommunityEvents: editingGoal.wantsCommunityEvents,
            }}
            onSave={handleUpdate}
            onCancel={() => setEditingGoalId(null)}
            submitLabel="Update Hobby Goal"
          />
        </div>
      ) : null}
    </section>
  )
}

export default HobbyGoalsSection
