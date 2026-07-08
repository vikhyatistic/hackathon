import type {
  ActivityCategory,
  GoalCategory,
  LongTermGoal,
  RecommendationCategory,
  RecommendationType,
  WeekendVibe,
} from '../types'

export interface GoalActivityTemplate {
  titleTemplate: string
  category: RecommendationCategory
  recommendationType: RecommendationType
  defaultDurationMinutes: number
  suggestedStartTime: string
  suggestedEndTime: string
  reasonTemplate: string
  tags: string[]
  activityCategory: ActivityCategory
}

export interface HobbyActivityTemplate {
  titleTemplate: string
  category: RecommendationCategory
  recommendationType: RecommendationType
  defaultDurationMinutes: number
  suggestedStartTime: string
  suggestedEndTime: string
  reasonTemplate: string
  tags: string[]
  activityCategory: ActivityCategory
}

export const goalActivityTemplates: Record<GoalCategory, GoalActivityTemplate[]> = {
  Health: [
    {
      titleTemplate: 'Focused workout block for {goal}',
      category: 'Fitness',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 60,
      suggestedStartTime: '08:00',
      suggestedEndTime: '09:00',
      reasonTemplate: 'A short but consistent weekend fitness block keeps momentum on {goal}.',
      tags: ['Fitness', 'Health'],
      activityCategory: 'Fitness',
    },
    {
      titleTemplate: 'Active recovery walk for {goal}',
      category: 'Rest',
      recommendationType: 'Rest',
      defaultDurationMinutes: 45,
      suggestedStartTime: '18:00',
      suggestedEndTime: '18:45',
      reasonTemplate: 'Active recovery helps avoid burnout while still supporting {goal}.',
      tags: ['Wellness', 'Rest'],
      activityCategory: 'Rest',
    },
  ],
  Career: [
    {
      titleTemplate: 'Deep work sprint for {goal}',
      category: 'Career',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 120,
      suggestedStartTime: '10:00',
      suggestedEndTime: '12:00',
      reasonTemplate: 'A distraction-free sprint makes measurable progress on {goal}.',
      tags: ['Career', 'Learning'],
      activityCategory: 'Career',
    },
    {
      titleTemplate: 'Portfolio review & planning for {goal}',
      category: 'Learning',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 75,
      suggestedStartTime: '16:00',
      suggestedEndTime: '17:15',
      reasonTemplate: 'Reviewing output and planning next steps keeps {goal} practical.',
      tags: ['Career', 'Productive'],
      activityCategory: 'Career',
    },
  ],
  Learning: [
    {
      titleTemplate: 'Learning session for {goal}',
      category: 'Learning',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 90,
      suggestedStartTime: '09:30',
      suggestedEndTime: '11:00',
      reasonTemplate: 'A structured learning session gives steady progress on {goal}.',
      tags: ['Learning', 'Productive'],
      activityCategory: 'Learning',
    },
    {
      titleTemplate: 'Practice + recap for {goal}',
      category: 'Workshop',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 60,
      suggestedStartTime: '15:00',
      suggestedEndTime: '16:00',
      reasonTemplate: 'Practice plus recap helps convert learning into long-term retention for {goal}.',
      tags: ['Learning'],
      activityCategory: 'Learning',
    },
  ],
  Creative: [
    {
      titleTemplate: 'Creative output block for {goal}',
      category: 'Art',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 90,
      suggestedStartTime: '11:00',
      suggestedEndTime: '12:30',
      reasonTemplate: 'A protected creative block supports meaningful progress on {goal}.',
      tags: ['Art', 'Creative'],
      activityCategory: 'Creative',
    },
  ],
  Social: [
    {
      titleTemplate: 'Social outreach session for {goal}',
      category: 'Community',
      recommendationType: 'Community Event',
      defaultDurationMinutes: 60,
      suggestedStartTime: '17:00',
      suggestedEndTime: '18:00',
      reasonTemplate: 'Regular social touchpoints are key to making progress on {goal}.',
      tags: ['Social', 'Community'],
      activityCategory: 'Social',
    },
  ],
  Finance: [
    {
      titleTemplate: 'Money review & planning for {goal}',
      category: 'Career',
      recommendationType: 'Goal Progress',
      defaultDurationMinutes: 60,
      suggestedStartTime: '10:30',
      suggestedEndTime: '11:30',
      reasonTemplate: 'A weekly planning check keeps your financial goal {goal} on track.',
      tags: ['Career', 'Productive'],
      activityCategory: 'Career',
    },
  ],
  Personal: [
    {
      titleTemplate: 'Personal growth journaling for {goal}',
      category: 'Rest',
      recommendationType: 'Rest',
      defaultDurationMinutes: 45,
      suggestedStartTime: '20:00',
      suggestedEndTime: '20:45',
      reasonTemplate: 'Reflection and journaling support progress on {goal} with low stress.',
      tags: ['Rest', 'Learning'],
      activityCategory: 'Rest',
    },
  ],
}

export const hobbyActivityTemplates: HobbyActivityTemplate[] = [
  {
    titleTemplate: '{hobby} practice session',
    category: 'Learning',
    recommendationType: 'Goal Progress',
    defaultDurationMinutes: 60,
    suggestedStartTime: '09:00',
    suggestedEndTime: '10:00',
    reasonTemplate: 'Consistent weekend practice is the fastest way to grow in {hobby}.',
    tags: ['Learning'],
    activityCategory: 'Learning',
  },
  {
    titleTemplate: '{hobby} skill drill',
    category: 'Workshop',
    recommendationType: 'Goal Progress',
    defaultDurationMinutes: 75,
    suggestedStartTime: '14:30',
    suggestedEndTime: '15:45',
    reasonTemplate: 'Targeted drills convert theory into confidence for {hobby}.',
    tags: ['Learning', 'Fitness'],
    activityCategory: 'Learning',
  },
]

export const vibeRestRecommendations: Record<WeekendVibe, GoalActivityTemplate> = {
  Relaxing: {
    titleTemplate: 'Slow brunch + no-screen downtime',
    category: 'Rest',
    recommendationType: 'Rest',
    defaultDurationMinutes: 90,
    suggestedStartTime: '11:30',
    suggestedEndTime: '13:00',
    reasonTemplate: 'Your relaxing vibe preference benefits from intentionally unstructured time.',
    tags: ['Rest', 'Food'],
    activityCategory: 'Rest',
  },
  Adventurous: {
    titleTemplate: 'Nature trail walk and reset',
    category: 'Adventure',
    recommendationType: 'Fun',
    defaultDurationMinutes: 120,
    suggestedStartTime: '07:30',
    suggestedEndTime: '09:30',
    reasonTemplate: 'Adventure-focused weekends work best with active outdoor resets.',
    tags: ['Outdoors', 'Fitness'],
    activityCategory: 'Outdoors',
  },
  Social: {
    titleTemplate: 'Coffee catch-up with friends',
    category: 'Community',
    recommendationType: 'Community Event',
    defaultDurationMinutes: 75,
    suggestedStartTime: '17:30',
    suggestedEndTime: '18:45',
    reasonTemplate: 'A social touchpoint matches your preferred weekend energy.',
    tags: ['Social', 'Community'],
    activityCategory: 'Social',
  },
  Productive: {
    titleTemplate: 'Weekly planning + execution block',
    category: 'Career',
    recommendationType: 'Goal Progress',
    defaultDurationMinutes: 90,
    suggestedStartTime: '09:30',
    suggestedEndTime: '11:00',
    reasonTemplate: 'Your productive vibe is supported by a plan-first execution block.',
    tags: ['Career', 'Learning'],
    activityCategory: 'Career',
  },
  'Family-friendly': {
    titleTemplate: 'Family board-game and park time',
    category: 'Community',
    recommendationType: 'Fun',
    defaultDurationMinutes: 120,
    suggestedStartTime: '16:00',
    suggestedEndTime: '18:00',
    reasonTemplate: 'Family-friendly weekends are strongest with shared low-stress activities.',
    tags: ['Family', 'Community'],
    activityCategory: 'Social',
  },
  Balanced: {
    titleTemplate: 'Balanced reset block (walk + journaling)',
    category: 'Rest',
    recommendationType: 'Rest',
    defaultDurationMinutes: 60,
    suggestedStartTime: '18:30',
    suggestedEndTime: '19:30',
    reasonTemplate: 'This helps keep your weekend balanced between progress and recovery.',
    tags: ['Rest', 'Wellness'],
    activityCategory: 'Rest',
  },
}

export const getGoalTemplateForGoal = (goal: LongTermGoal): GoalActivityTemplate => {
  const templates = goalActivityTemplates[goal.category]
  return templates[goal.id.length % templates.length]
}
