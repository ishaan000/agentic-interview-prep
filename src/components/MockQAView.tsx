'use client'

import React, { useState } from 'react'
import { PrepData, FeedbackEntry } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CheckCircle, AlertCircle, Lightbulb, ChevronRight, ChevronLeft } from 'lucide-react'

interface MockQAViewProps {
  prepData: PrepData
  currentQuestionIndex: number
  userAnswer?: string
  feedback?: FeedbackEntry
  onAnswerSubmit: (answer: string) => void
  onNext: () => void
  onPrev: () => void
  isLoading?: boolean
}

const MOCK_QUESTIONS = [
  'Tell me about yourself.',
  'Why are you interested in this role?',
  'What are you looking for in your next opportunity?',
  'Describe a situation where you had to overcome a significant challenge at work.',
  'How do you approach working with cross-functional teams?',
  'What are your questions for me?',
]

export function MockQAView({
  prepData,
  currentQuestionIndex,
  userAnswer = '',
  feedback,
  onAnswerSubmit,
  onNext,
  onPrev,
  isLoading = false,
}: MockQAViewProps) {
  const [currentAnswer, setCurrentAnswer] = useState(userAnswer)
  const question = MOCK_QUESTIONS[currentQuestionIndex]
  const hasAnswered = !!feedback

  const handleSubmit = () => {
    if (currentAnswer.trim()) {
      onAnswerSubmit(currentAnswer)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Mock Interview</h1>
            <div className="mt-2 flex gap-2">
              <Badge variant="primary">{prepData.context.company}</Badge>
              <Badge variant="primary">{prepData.context.role}</Badge>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Question</div>
            <div className="text-3xl font-bold text-indigo-600">
              {currentQuestionIndex + 1}/{MOCK_QUESTIONS.length}
            </div>
          </div>
        </div>

        <div className="mb-6 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
            style={{ width: `${((currentQuestionIndex + 1) / MOCK_QUESTIONS.length) * 100}%` }}
          />
        </div>

        <Card className="mb-6">
          <CardContent className="pt-6">
            <h2 className="text-2xl font-semibold text-gray-900">{question}</h2>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Answer</CardTitle>
            <CardDescription>Speak naturally. Include specific examples and numbers when relevant.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!hasAnswered ? (
              <>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Type your answer here... (2-3 minutes of speaking, roughly 300-400 words)"
                  rows={8}
                  disabled={isLoading}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none disabled:bg-gray-50"
                />

                <button
                  onClick={handleSubmit}
                  disabled={isLoading || !currentAnswer.trim()}
                  className="w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Getting Feedback...' : 'Get Coaching Feedback'}
                </button>
              </>
            ) : (
              <>
                <div className="rounded-lg bg-gray-50 p-4 border border-gray-200">
                  <p className="text-gray-700">{currentAnswer}</p>
                </div>

                {feedback && (
                  <div className="space-y-4 mt-6 border-t pt-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Coaching</h3>
                      <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
                        <p className="text-blue-900 text-sm leading-relaxed">{feedback.coaching}</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        What Worked
                      </h3>
                      <ul className="space-y-2">
                        {feedback.strengths.map((strength, i) => (
                          <li key={i} className="flex gap-3 items-start text-sm">
                            <span className="text-green-600 font-bold flex-shrink-0">•</span>
                            <span className="text-gray-700">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                        <AlertCircle className="h-5 w-5 text-amber-600" />
                        Next Level
                      </h3>
                      <ul className="space-y-2">
                        {feedback.improvements.map((improvement, i) => (
                          <li key={i} className="flex gap-3 items-start text-sm">
                            <span className="text-amber-600 font-bold flex-shrink-0">•</span>
                            <span className="text-gray-700">{improvement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {feedback.suggestedPhrasing && (
                      <div>
                        <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
                          <Lightbulb className="h-5 w-5 text-yellow-600" />
                          Try This Instead
                        </h3>
                        <div className="rounded-lg bg-yellow-50 p-4 border border-yellow-200">
                          <p className="text-yellow-900 text-sm">{feedback.suggestedPhrasing}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => {
                    setCurrentAnswer('')
                  }}
                  className="w-full rounded-lg border border-indigo-600 px-6 py-3 font-semibold text-indigo-600 transition-all hover:bg-indigo-50"
                >
                  Try Again
                </button>
              </>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 flex gap-4">
          <button
            onClick={onPrev}
            disabled={currentQuestionIndex === 0 || isLoading}
            className="flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          {hasAnswered && (
            <button
              onClick={onNext}
              disabled={currentQuestionIndex === MOCK_QUESTIONS.length - 1}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gray-900 text-white font-semibold hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
