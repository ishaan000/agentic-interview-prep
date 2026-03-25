'use client'

import React, { useState } from 'react'
import { PrepData, FeedbackEntry } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { CheckCircle, MessageSquare, RotateCcw } from 'lucide-react'

interface FeedbackViewProps {
  prepData: PrepData
  allFeedback: Record<number, FeedbackEntry>
  onReset: () => void
}

const MOCK_QUESTIONS = [
  'Tell me about yourself.',
  'Why are you interested in this role?',
  'What are you looking for in your next opportunity?',
  'Describe a situation where you had to overcome a significant challenge at work.',
  'How do you approach working with cross-functional teams?',
  'What are your questions for me?',
]

export function FeedbackView({ prepData, allFeedback, onReset }: FeedbackViewProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const completedQuestions = Object.keys(allFeedback).length
  const avgStrengths =
    completedQuestions > 0
      ? Object.values(allFeedback).reduce((sum, fb) => sum + fb.strengths.length, 0) / completedQuestions
      : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">Interview Debrief</h1>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge variant="primary">{prepData.context.company}</Badge>
            <Badge variant="primary">{prepData.context.role}</Badge>
            <Badge variant="success">{completedQuestions} questions completed</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600">{completedQuestions}</div>
                <div className="text-sm text-gray-600 mt-2">Questions Answered</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">{avgStrengths.toFixed(1)}</div>
                <div className="text-sm text-gray-600 mt-2">Avg Strengths per Q</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600">
                  {Math.round((completedQuestions / MOCK_QUESTIONS.length) * 100)}%
                </div>
                <div className="text-sm text-gray-600 mt-2">Practice Complete</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Overall Patterns</CardTitle>
            <CardDescription>Key themes from your answers across all questions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex gap-3 items-start">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Strengths</p>
                  <p className="text-sm text-gray-600 mt-1">
                    You're providing specific examples and including impact metrics. Your stories have good structure.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <MessageSquare className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Focus Areas</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Try to lead even stronger with the business impact first, then add context. Also pause between
                    thoughts.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Question-by-Question Feedback</h2>
          <div className="space-y-3">
            {MOCK_QUESTIONS.map((question, index) => {
              const feedback = allFeedback[index]
              const isExpanded = expandedIndex === index

              return (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <button
                    onClick={() => setExpandedIndex(isExpanded ? null : index)}
                    className="w-full text-left"
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                          <span className="text-sm font-semibold text-indigo-600">{index + 1}</span>
                        </div>

                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{question}</p>
                          {feedback && (
                            <p className="text-sm text-gray-600 mt-1">{feedback.coaching.substring(0, 100)}...</p>
                          )}
                        </div>

                        <div className="text-gray-400">
                          {isExpanded ? '−' : '+'}
                        </div>
                      </div>

                      {isExpanded && feedback && (
                        <div className="mt-6 pt-6 border-t border-gray-200 space-y-4">
                          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                            <p className="font-semibold text-blue-900 text-sm mb-2">Coaching</p>
                            <p className="text-blue-800 text-sm">{feedback.coaching}</p>
                          </div>

                          <div>
                            <p className="font-semibold text-gray-900 text-sm mb-2">Strengths</p>
                            <ul className="space-y-1">
                              {feedback.strengths.map((strength, i) => (
                                <li key={i} className="flex gap-2 text-sm text-gray-700">
                                  <span className="text-green-600">✓</span> {strength}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="font-semibold text-gray-900 text-sm mb-2">Next Level</p>
                            <ul className="space-y-1">
                              {feedback.improvements.map((improvement, i) => (
                                <li key={i} className="flex gap-2 text-sm text-gray-700">
                                  <span className="text-amber-600">→</span> {improvement}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {feedback.suggestedPhrasing && (
                            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                              <p className="font-semibold text-yellow-900 text-sm mb-2">Try This Phrasing</p>
                              <p className="text-yellow-800 text-sm">{feedback.suggestedPhrasing}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </button>
                </Card>
              )
            })}
          </div>
        </div>

        <Card className="mb-8 bg-indigo-50 border-indigo-200">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-indigo-900 mb-2">Next Steps</h3>
            <ul className="space-y-2 text-sm text-indigo-800">
              <li>• Review the coaching feedback on your weaker answers</li>
              <li>• Re-record your answers focusing on the suggested phrasings</li>
              <li>• Practice your 90-second intro 10+ times until it feels natural</li>
              <li>• Prepare your company-specific questions</li>
              <li>• Do a full mock interview with a friend before the real thing</li>
            </ul>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <button
            onClick={onReset}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50"
          >
            <RotateCcw className="h-5 w-5" />
            Start New Interview Prep
          </button>
        </div>
      </div>
    </div>
  )
}
