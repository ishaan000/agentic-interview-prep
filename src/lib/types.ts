export interface PrepInput {
  company: string
  role: string
  stage: string
  interviewer?: string
  jobDescription?: string
  notes?: string
  mode?: 'quick' | 'deep'
}

export interface PrepContext {
  company: string
  about: string
  role: string
  stage: string
  interviewer?: string
}

export interface Story {
  title: string
  relevance: string
  numbers: string
  pastPerformance?: string
}

export interface WatchForItem {
  flag: string
  note: string
}

export interface PrepData {
  context: PrepContext
  intro: string
  stories: Story[]
  questions: string[]
  watchFor: WatchForItem[]
}

export interface MockInterviewRequest {
  prepContext: PrepContext
  question: string
  userAnswer: string
  questionIndex: number
}

export interface FeedbackEntry {
  coaching: string
  strengths: string[]
  improvements: string[]
  suggestedPhrasing?: string
}

export interface AppState {
  step: 'input' | 'loading' | 'prep' | 'mock' | 'feedback'
  prepInput?: PrepInput
  prepData?: PrepData
  currentQuestionIndex: number
  answers: Record<number, string>
  feedback: Record<number, FeedbackEntry>
  error?: string
}
