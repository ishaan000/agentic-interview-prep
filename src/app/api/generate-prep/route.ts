import { NextRequest, NextResponse } from 'next/server'
import { callClaudeWithTools } from '@/lib/anthropic'
import { GENERATE_PREP_SYSTEM_PROMPT, TOOLS_DEFINITION } from '@/lib/prompts'
import { PrepInput, PrepData } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body: PrepInput = await request.json()

    const { company, role, stage, interviewer, jobDescription, notes, mode } = body

    if (!company || !role) {
      return NextResponse.json({ error: 'Company and role are required' }, { status: 400 })
    }

    let userMessage = `Generate a personalized interview prep document for the following:

Company: ${company}
Role: ${role}
Interview Stage: ${stage}
${interviewer ? `Interviewer: ${interviewer}` : ''}
${jobDescription ? `Job Description: ${jobDescription}` : ''}
${notes ? `Candidate Notes: ${notes}` : ''}
${mode === 'quick' ? 'Mode: Quick 10-minute prep' : 'Mode: Deep comprehensive coaching'}

Please generate comprehensive, actionable interview prep tailored to this specific opportunity.`

    const response = await callClaudeWithTools(
      GENERATE_PREP_SYSTEM_PROMPT,
      userMessage,
      TOOLS_DEFINITION
    )

    let prepData: PrepData

    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (!jsonMatch) {
        console.error('No JSON found in response:', response)
        throw new Error('Invalid response format')
      }

      prepData = JSON.parse(jsonMatch[0])
    } catch (parseError) {
      console.error('Failed to parse response:', response, parseError)
      return NextResponse.json(
        { error: 'Failed to parse interview prep data' },
        { status: 500 }
      )
    }

    if (!prepData.context || !prepData.intro || !prepData.stories || !prepData.questions) {
      return NextResponse.json(
        { error: 'Invalid prep data structure' },
        { status: 500 }
      )
    }

    return NextResponse.json(prepData)
  } catch (error) {
    console.error('Error generating prep:', error)
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred'
    return NextResponse.json({ error: errorMessage }, { status: 500 })
  }
}
