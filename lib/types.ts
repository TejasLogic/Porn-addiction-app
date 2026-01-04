export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  age: number | null
  relationship_status: string | null
  addiction_duration: string | null
  motivation: string | null
  biggest_challenge: string | null
  streak_goal: number
  created_at: string
  updated_at: string
}

export interface ProgressEntry {
  id: string
  user_id: string
  entry_date: string
  status: "success" | "relapse"
  notes: string | null
  mood: number | null
  created_at: string
}

export interface Achievement {
  id: string
  user_id: string
  achievement_type: string
  achievement_name: string
  earned_at: string
  milestone_days: number | null
}

export interface BlockedWebsite {
  id: string
  user_id: string
  url: string
  created_at: string
}

export interface BlockedKeyword {
  id: string
  user_id: string
  keyword: string
  created_at: string
}

export interface Routine {
  id: string
  user_id: string
  title: string
  description: string | null
  icon: string | null
  color: string | null
  completed_at: string | null
  created_at: string
}

export interface DailyCheckin {
  id: string
  user_id: string
  checkin_date: string
  urge_level: number | null
  trigger_notes: string | null
  coping_strategy: string | null
  created_at: string
}
