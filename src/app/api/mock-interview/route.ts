import { NextRequest, NextResponse } from 'next/server'
import { callClaudeSimple } from '@/lib/anthropic'
import { MOCK_INTERVIEW_SYSTEM_PROMPT } from '@/lib/prompts'
import { MockInterviewRequest, FeedbackEntry, PrepContext } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: MockInterviewRequest = await request.json()

    const { prepContext, question, userAnswer, questionIndex } = body

    if (!question || !userAnswer) {
      return NextResponse.json({ error: 'Question and answer are required' }, { status: 400 })
    }

    const userMessage = `Interview Question: "${question}"

Candidate's Answer:
${userAnswer}

Company Context: ${prepContext.company}
Role: ${prepContext.role}
Interview Stage: ${prepContext.stage}

${prepContext.interviewer ? `Interviewer: ${prepContext.interviewer}` : ''}

Please provide coaching feedback on this answer. Be specific, constructive, and actionable.`

    const response = await callClaudeSimple(MOCK_INTERVIEW_SYSTEM_PROMPT, userMessage)

    let feedback: FeedbackEntry

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        console.error('No JSON found in response:', response)
        throw new Error('Invalid response format')
      }

      feedback = JSON.parse(jsonMatch[0])
    } catch (parseError) {
      console.error('Failed to parse response:', response, parseError)
      return NextResponse.json(
        { error: 'Failed to parse feedback data' },
        { status: 500 }
      )
    }

    if (!feedback.coaching || !feedback.strengths || !feedback.improvements) {
      return NextResponse.json(
        { error: 'Invalid feedback structure' },
        { status: 500 }
      )
    }

    return NextResponse.json(feedback)
  } catch (error) {
    console.error('Error getting feedback:', error)
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
