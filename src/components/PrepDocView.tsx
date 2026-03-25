'use client'

import React, { useState } from 'react'
import { PrepData } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Lightbulb, CheckCircle, AlertCircle, HelpCircle } from 'lucide-react'

interface PrepDocViewProps {
  data: PrepData
  onStartMockInterview: () => void
}

export function PrepDocView({ data, onStartMockInterview }: PrepDocViewProps) {
  const [activeTab, setActiveTab] = useState<'intro' | 'stories' | 'questions' | 'watch'>('intro')

  const tabs = [
    { id: 'intro', label: '90-Second Intro' },
    { id: 'stories', label: 'Power Stories' },
    { id: 'questions', label: 'Your Questions' },
    { id: 'watch', label: 'Watch For' },
  ] as const

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Your Interview Prep</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="primary">{data.context.company}</Badge>
                <Badge variant="primary">{data.context.role}</Badge>
                <Badge variant="default">{data.context.stage}</Badge>
              </div>
            </div>
            <button
              onClick={onStartMockInterview}
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:from-indigo-700 hover:to-purple-700"
            >
              Start Mock Interview
            </button>
          </div>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 leading-relaxed">{data.context.about}</p>
            {data.context.interviewer && (
              <p className="mt-4 text-sm text-gray-700">
                <span className="font-semibold">Interviewer:</span> {data.context.interviewer}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'intro' && (
          <Card>
            <CardHeader>
              <CardTitle>Your 90-Second Intro</CardTitle>
              <CardDescription>
                Lead with impact, tell a strong story with numbers, end with why this company matters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-indigo-50 p-6 border border-indigo-200">
                <p className="whitespace-pre-wrap text-gray-900 leading-relaxed">{data.intro}</p>
              </div>
              <div className="mt-6 rounded-lg bg-blue-50 p-4 border border-blue-200 flex gap-3">
                <Lightbulb className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 text-sm">Pro tip:</p>
                  <p className="text-blue-800 text-sm mt-1">
                    Practice this until it feels natural. Time yourself—aim for 90-120 seconds. Hit the numbers
                    hard.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'stories' && (
          <div className="space-y-4">
            {data.stories.map((story, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{story.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Why This Story</h4>
                    <p className="text-gray-700 text-sm mt-1">{story.relevance}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Numbers to Emphasize</h4>
                    <p className="text-gray-700 text-sm mt-1">{story.numbers}</p>
                  </div>

                  {story.pastPerformance && (
                    <div className="rounded-lg bg-green-50 p-3 border border-green-200">
                      <h4 className="font-semibold text-green-900 text-sm">How It's Landed</h4>
                      <p className="text-green-800 text-sm mt-1">{story.pastPerformance}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

            <div className="rounded-lg bg-blue-50 p-4 border border-blue-200 flex gap-3">
              <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900 text-sm">Story Selection:</p>
                <p className="text-blue-800 text-sm mt-1">
                  These are your strongest, most relevant stories. Don't add more—depth beats breadth.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <Card>
            <CardHeader>
              <CardTitle>Company-Specific Questions</CardTitle>
              <CardDescription>Ask these to show genuine research and interest</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {data.questions.map((question, index) => (
                  <li key={index} className="flex gap-3 items-start">
                    <span className="font-semibold text-indigo-600 flex-shrink-0">{index + 1}.</span>
                    <span className="text-gray-700">{question}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-lg bg-blue-50 p-4 border border-blue-200 flex gap-3">
                <HelpCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 text-sm">Why Company-Specific?</p>
                  <p className="text-blue-800 text-sm mt-1">
                    Generic questions hurt more than they help. These are researched, specific, and show you've
                    done your homework.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'watch' && (
          <div className="space-y-4">
            {data.watchFor.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    {item.flag}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{item.note}</p>
                </CardContent>
              </Card>
            ))}

            <div className="rounded-lg bg-amber-50 p-4 border border-amber-200 flex gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 text-sm">Preparation Tips:</p>
                <p className="text-amber-800 text-sm mt-1">
                  These are common pitfalls and patterns from real interviews. Watch for them and practice your
                  responses.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
