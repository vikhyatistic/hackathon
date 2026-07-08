import EmptyState from './EmptyState'
import {
  BUDGET_OPTIONS,
  INTEREST_OPTIONS,
  TRAVEL_RADIUS_OPTIONS,
  WEEKEND_VIBE_OPTIONS,
} from '../types'
import type { Interest, UserPreferences } from '../types'

interface PreferencesSectionProps {
  preferences: UserPreferences
  onChange: (preferences: UserPreferences) => void
}

function PreferencesSection({ preferences, onChange }: PreferencesSectionProps) {
  const toggleInterest = (interest: Interest): void => {
    const hasInterest = preferences.interests.includes(interest)
    const nextInterests = hasInterest
      ? preferences.interests.filter((item) => item !== interest)
      : [...preferences.interests, interest]

    onChange({
      ...preferences,
      interests: nextInterests,
    })
  }

  const hasAnyPreference = preferences.location.trim().length > 0 || preferences.interests.length > 0

  return (
    <section className="card section" aria-labelledby="preferences-heading">
      <div className="section-heading">
        <h2 id="preferences-heading">User Preferences</h2>
      </div>

      {!hasAnyPreference ? (
        <EmptyState
          title="No preferences set yet"
          description="Add your location, interests, and vibe to get personalized recommendations."
        />
      ) : null}

      <div className="form-grid two-columns">
        <label className="field">
          <span>Location / city</span>
          <input
            type="text"
            value={preferences.location}
            onChange={(event) => onChange({ ...preferences, location: event.target.value })}
            placeholder="e.g. Bengaluru"
          />
        </label>

        <label className="field">
          <span>Budget preference</span>
          <select
            value={preferences.budgetPreference}
            onChange={(event) =>
              onChange({ ...preferences, budgetPreference: event.target.value as UserPreferences['budgetPreference'] })
            }
          >
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Travel radius</span>
          <select
            value={preferences.travelRadiusKm}
            onChange={(event) =>
              onChange({
                ...preferences,
                travelRadiusKm: Number(event.target.value) as UserPreferences['travelRadiusKm'],
              })
            }
          >
            {TRAVEL_RADIUS_OPTIONS.map((radius) => (
              <option key={radius} value={radius}>
                {radius} km
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Preferred weekend vibe</span>
          <select
            value={preferences.weekendVibe}
            onChange={(event) =>
              onChange({ ...preferences, weekendVibe: event.target.value as UserPreferences['weekendVibe'] })
            }
          >
            {WEEKEND_VIBE_OPTIONS.map((vibe) => (
              <option key={vibe} value={vibe}>
                {vibe}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="field">
        <span>Interests</span>
        <div className="chip-grid">
          {INTEREST_OPTIONS.map((interest) => {
            const active = preferences.interests.includes(interest)
            return (
              <button
                type="button"
                key={interest}
                className={`chip ${active ? 'chip-active' : ''}`}
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </button>
            )
          })}
        </div>
        {preferences.interests.length === 0 ? (
          <EmptyState
            title="No interests selected"
            description="Pick at least one interest so recommendations can match your style."
          />
        ) : null}
      </div>
    </section>
  )
}

export default PreferencesSection
