export type Stage = 'Applied' | 'Screened' | 'Interview' | 'Offer' | 'Hired'

export type StageType = 'moved' | 'created' | 'updated' | 'note' | 'deleted'

export interface HistoryEvent {
  id: string
  type: StageType
  text: string
  timestamp: number
}

export interface Candidate {
  id: string
  name: string
  email: string
  role: string
  stage: Stage
  notes: string[]
  history: HistoryEvent[]
  createdAt: number
  updatedAt: number
}

export const STAGES: Stage[] = [
  'Applied',
  'Screened',
  'Interview',
  'Offer',
  'Hired',
]

export const STORAGE_KEY = 'candidate-timeline:data'
