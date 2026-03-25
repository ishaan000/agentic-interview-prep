'use client'

import { useState, useCallback } from 'react'
import { PrepInput, PrepData, FeedbackEntry, AppState } from '@/lib/types'

const INITIAL_STATE: AppState = {
  step: 'input',
  currentQuestionIndex: 0,
  answers: {},
  feedback: {},
}

export function useInterviewPrep() {
  const [state, setState] = useState<AppState>(INITIAL_STATE)

  const handleGeneratePrep = useCallback(async (input: PrepInput) => {
    setState((prev) => ({
      ...prev,
      step: 'loading',
      prepInput: input,
    }))

    try {
      const response = await fetch('/api/generate-prep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })

      if (!response.ok) {
        throw new Error('Failed to generate prep')
      }

      const prepData: PrepData = await response.json()

      setState((prev) => ({
        ...prev,
        step: 'prep',
        prepData,
      }))
    } catch (error) {
      setState((prev) => ({
        ...prev,
        step: 'input',
        error: error instanceof Error ? error.message : 'An error occurred',
      }))
    }
  }, [])

  const handleStartMockInterview = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: 'mock',
      currentQuestionIndex: 0,
    }))
  }, [])

  const handleSubmitAnswer = useCallback(async (answer: string) => {
    const { prepData, currentQuestionIndex } = state

    if (!prepData) {
      console.error('No prep data available')
      return
    }

    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQuestionIndex]: answer,
      },
    }))

    const MOCK_QUESTIONS = [
      'Tell me about yourself.',
      'Why are you interested in this role?',
      'What are you looking for in your next opportunity?',
      'Describe a situation where you had to overcome a significant challenge at work.',
      'How do you approach working with cross-functional teams?',
      'What are your questions for me?',
    ]

    const question = MOCK_QUESTIONS[currentQuestionIndex]

    try {
      const response = await fetch('/api/mock-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prepContext: prepData.context,
          question,
          userAnswer: answer,
          questionIndex: currentQuestionIndex,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get feedback')
      }

      const feedback: FeedbackEntry = await response.json()

      setState((prev) => ({
        ...prev,
        feedback: {
          ...prev.feedback,
          [currentQuestionIndex]: feedback,
        },
      }))
    } catch (error) {
      console.error('Error getting feedback:', error)
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to get feedback',
      }))
    }
  }, [state])

  const handleNextQuestion = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.min(prev.currentQuestionIndex + 1, 5),
    }))
  }, [])

  const handlePrevQuestion = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentQuestionIndex: Math.max(prev.currentQuestionIndex - 1, 0),
    }))
  }, [])

  const handleGoToFeedback = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: 'feedback',
    }))
  }, [])

  const handleReset = useCallback(() => {
    setState(INITIAL_STATE)
  }, [])

  return {
    state,
    handleGeneratePrep,
    handleStartMockInterview,
    handleSubmitAnswer,
    handleNextQuestion,
    handlePrevQuestion,
    handleGoToFeedback,
    handleReset,
  }
}
