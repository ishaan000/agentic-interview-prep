'use client'

import React, { useState, useEffect } from 'react'

const STEPS = [
  { label: 'Analyzing company', description: 'Researching company background and culture' },
  { label: 'Studying role requirements', description: 'Understanding key skills and experience needed' },
  { label: 'Crafting your story', description: 'Tailoring your narrative for maximum impact' },
  { label: 'Generating questions', description: 'Creating company-specific research questions' },
  { label: 'Finalizing coaching', description: 'Personalizing interview strategies' },
]

export function LoadingScreen() {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Generating Your Interview Prep</h1>
          <p className="text-gray-600">AI is customizing your coaching in real-time</p>
        </div>

        <div className="space-y-8">
          {STEPS.map((step, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="relative flex h-12 w-12 items-center justify-center flex-shrink-0">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    index < currentStep ? 'bg-gradient-to-r from-indigo-500 to-purple-500' : 'bg-gray-200'
                  }`}
                />
                <div className="relative flex items-center justify-center h-10 w-10">
                  {index < currentStep ? (
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : index === currentStep ? (
                    <div className="h-6 w-6 rounded-full border-2 border-transparent border-t-indigo-500 border-r-indigo-500 animate-spin" />
                  ) : (
                    <div className="h-6 w-6" />
                  )}
                </div>
              </div>

              <div className="pt-2 flex-1">
                <p
                  className={`font-semibold transition-colors ${
                    index <= currentStep ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </p>
                <p
                  className={`text-sm transition-colors ${
                    index <= currentStep ? 'text-gray-600' : 'text-gray-400'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
