import Anthropic from '@anthropic-ai/sdk'

function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error('ANTHROPIC_API_KEY environment variable is not set')
  }
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  })
}


export async function callClaudeWithTools(
  systemPrompt: string,
  userMessage: string,
  tools: unknown[]
): Promise<string> {
  const messages: Anthropic.MessageParam[] = [
    {
      role: 'user',
      content: userMessage,
    },
  ]

  const client = getClient()
  let response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: systemPrompt,
    tools: tools as Anthropic.Messages.Tool[],
    messages: messages,
  })

  let iterations = 0
  const maxIterations = 10

  while (response.stop_reason === 'tool_use' && iterations < maxIterations) {
    iterations++

    const toolUseBlocks = response.content.filter((block): block is Anthropic.Messages.ToolUseBlock => block.type === 'tool_use')

    if (toolUseBlocks.length === 0) {
      break
    }

    const toolResults: Anthropic.Messages.ToolResultBlockParam[] = []

    for (const toolUse of toolUseBlocks) {
      let result: string

      if (toolUse.name === 'web_search') {
        const query = (toolUse.input as { query?: string }).query || 'search'
        result = `Search results for "${query}": [Mock search results would appear here in production. This tool would connect to a real search API.]`
      } else if (toolUse.name === 'analyze_past_interviews') {
        const company = (toolUse.input as { company?: string }).company || 'the company'
        const role = (toolUse.input as { role?: string }).role || 'the role'
        result = `Past interview analysis for ${role} at ${company}: [Common patterns would appear here. Typical questions include behavioral questions about leadership, technical depth, and cultural fit. Success rate highest for candidates who have specific metrics and recent examples.]`
      } else {
        result = `Unknown tool: ${toolUse.name}`
      }

      toolResults.push({
        type: 'tool_result',
        tool_use_id: toolUse.id,
        content: result,
      })
    }

    messages.push({
      role: 'assistant',
      content: response.content,
    })

    messages.push({
      role: 'user',
      content: toolResults,
    })

    response = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      tools: tools as Anthropic.Messages.Tool[],
      messages: messages,
    })
  }

  const textContent = response.content.find((block): block is Anthropic.Messages.TextBlock => block.type === 'text')
  if (!textContent) {
    throw new Error('No text content in response')
  }

  return textContent.text
}

export async function callClaudeSimple(systemPrompt: string, userMessage: string): Promise<string> {
  const client = getClient()
  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: userMessage,
      },
    ],
  })

  const textContent = response.content.find((block): block is Anthropic.Messages.TextBlock => block.type === 'text')
  if (!textContent) {
    throw new Error('No text content in response')
  }

  return textContent.text
}

export { getClient as anthropicClient }
