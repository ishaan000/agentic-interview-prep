'use client'

import React, { useState } from 'react'
import { PrepInput } from '@/lib/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Zap, BookOpen } from 'lucide-react'

interface InputScreenProps {
  onSubmit: (input: PrepInput) => void
  isLoading?: boolean
}

export function InputScreen({ onSubmit, isLoading = false }: InputScreenProps) {
  const [mode, setMode] = useState<'quick' | 'deep'>('quick')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [stage, setStage] = useState('phone')
  const [interviewer, setInterviewer] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!company.trim() || !role.trim()) {
      alert('Please fill in company and role')
      return
    }

    onSubmit({
      company: company.trim(),
      role: role.trim(),
      stage,
      interviewer: interviewer.trim() || undefined,
      jobDescription: jobDescription.trim() || undefined,
      notes: notes.trim() || undefined,
      mode,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Interview Prep
          </h1>
          <p className="text-lg text-gray-600">Get AI-powered coaching tailored to your interview</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Prep Mode</CardTitle>
            <CardDescription>Choose how deep you want to dive into preparation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setMode('quick')}
                className={`rounded-lg border-2 p-4 transition-all ${
                  mode === 'quick'
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="mb-2 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="font-semibold text-gray-900">Quick</div>
                <div className="text-sm text-gray-600">10 minutes prep</div>
              </button>

              <button
                type="button"
                onClick={() => setMode('deep')}
                className={`rounded-lg border-2 p-4 transition-all ${
                  mode === 'deep'
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="mb-2 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="font-semibold text-gray-900">Deep</div>
                <div className="text-sm text-gray-600">Full coaching</div>
              </button>
            </div>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Interview Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Company *</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Anthropic"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Role *</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Senior Product Manager"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Interview Stage</label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                >
                  <option value="phone">Phone Screen</option>
                  <option value="first-round">First Round</option>
                  <option value="second-round">Second Round</option>
                  <option value="final">Final Round</option>
                  <option value="hiring-manager">Hiring Manager</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Additional Context</CardTitle>
              <CardDescription>Optional information to personalize your prep</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Interviewer Name (if known)</label>
                <input
                  type="text"
                  value={interviewer}
                  onChange={(e) => setInterviewer(e.target.value)}
                  placeholder="e.g., Jane Smith, VP Product"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Job Description</label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste key parts of the job description..."
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Your Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any relevant context about why you're interviewing, your background, key stories..."
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-indigo-500 focus:outline-none"
                  disabled={isLoading}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading || !company.trim() || !role.trim()}
              className="flex-1 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Generating Prep...' : 'Generate Interview Prep'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
