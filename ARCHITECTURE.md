# Architecture Overview

This document explains the design and integration patterns used in the Interview Prep website.

## System Design

### Component Hierarchy

```
App (page.tsx)
├── InputScreen - User provides interview details
├── LoadingScreen - Shows multi-step progress
├── PrepDocView - Displays AI-generated prep
│   ├── Intro tab
│   ├── Stories tab
│   ├── Questions tab
│   └── Watch For tab
├── MockQAView - Interactive Q&A practice
└── FeedbackView - Debrief and analytics
```

### State Flow

```javascript
// Initial state
{ step: 'input', currentQuestionIndex: 0, answers: {}, feedback: {} }

// After submitting interview details
→ { step: 'loading', prepInput: {...} }
→ { step: 'prep', prepData: {...} }

// Starting mock interview
→ { step: 'mock', currentQuestionIndex: 0 }

// After answering all questions
→ { step: 'feedback', feedback: {...} }
```

## Claude API Integration

### Tool-Enabled Prep Generation

The `/api/generate-prep` endpoint uses Claude's tool_use feature:

```typescript
// Tools available to Claude
[
  {
    name: 'web_search',
    description: 'Search for company info, recent news, interviewer background'
  },
  {
    name: 'analyze_past_interviews',
    description: 'Analyze patterns from successful interviews'
  }
]
```

**How it works:**
1. Claude decides if tools are needed
2. If yes, it returns `tool_use` block with tool name and input
3. Backend intercepts, processes tool request
4. Backend returns mock results (production: real search/analysis)
5. Claude continues with enhanced context
6. Loop until Claude produces final JSON response

**Example flow:**
```
User: Generate prep for Anthropic PM role
Claude: I'll help. Let me search for company info...
        [tool_use: web_search{"query": "Anthropic company info"}]
Backend: [Returns search results]
Claude: Great! Now let me analyze PM interview patterns...
        [tool_use: analyze_past_interviews{"company": "Anthropic", "role": "PM"}]
Backend: [Returns interview patterns]
Claude: Based on research, here's your personalized prep:
        {"context": {...}, "intro": "...", "stories": [...], ...}
```

### Response Parsing

The API routes include robust JSON parsing:

```typescript
// Response may contain JSON within markdown or plain text
const response = await callClaudeWithTools(...)
// e.g., "Here's your prep:\n\n```json\n{...}\n```"

// Extract JSON safely
const jsonMatch = response.match(/\{[\s\S]*\}/)
const prepData = JSON.parse(jsonMatch[0])
```

## Coaching Principles Architecture

### System Prompt Design

The `GENERATE_PREP_SYSTEM_PROMPT` encodes 7 core coaching principles:

1. **Lead with punchline** - Recent work first, compressed origin story
2. **Quality over quantity** - One strong story wins
3. **Go deep** - 2-3 points better than 8
4. **Numbers matter** - Include metrics, scale, impact
5. **Show research** - Company-specific questions
6. **Authentic narrative** - Honest, coherent career story
7. **Structured thinking** - Reasoning before implementation

These principles are:
- Explained in the system prompt
- Encoded in the output JSON schema
- Reinforced in the feedback loop
- Applied consistently across all interactions

### Multi-Turn Feedback Loop

The mock interview endpoint uses a simpler but effective pattern:

```typescript
// Single-turn Claude call (no tools needed for feedback)
const feedback = await callClaudeSimple(
  MOCK_INTERVIEW_SYSTEM_PROMPT,
  `Question: "${question}"
   Answer: "${userAnswer}"
   Context: ${prepContext}`
)

// Claude returns structured feedback
{
  "coaching": "Your opening was strong but...",
  "strengths": ["Specific example", "Good metrics"],
  "improvements": ["Add more detail", "Connect to role"],
  "suggestedPhrasing": "Try saying..."
}
```

## Data Types

### PrepData Structure

```typescript
interface PrepData {
  context: {
    company: string
    about: string
    role: string
    stage: string
    interviewer?: string
  }
  intro: string           // 90-second script
  stories: {
    title: string
    relevance: string
    numbers: string
    pastPerformance?: string
  }[]
  questions: string[]     // 5-7 research questions
  watchFor: {
    flag: string
    note: string
  }[]
}
```

### State Management

The `useInterviewPrep` hook manages:
- Current step in flow
- Interview prep input and generated prep data
- Mock interview answers (indexed by question number)
- Coaching feedback (indexed by question number)
- Error messages

```typescript
interface AppState {
  step: 'input' | 'loading' | 'prep' | 'mock' | 'feedback'
  prepInput?: PrepInput
  prepData?: PrepData
  currentQuestionIndex: number
  answers: Record<number, string>
  feedback: Record<number, FeedbackEntry>
  error?: string
}
```

## API Route Patterns

### Generate Prep (`/api/generate-prep`)

**Purpose:** AI-generate personalized interview prep

**Input validation:**
- Company and role are required
- Other fields optional but useful for context

**Claude interaction:**
- System: Coaching principles + output format
- User: Detailed interview context
- Tools: Search and interview analysis
- Response: Structured prep JSON

**Error handling:**
- Missing required fields → 400
- Claude API failure → 500 with error message
- JSON parse error → 500 with helpful message

### Mock Interview (`/api/mock-interview`)

**Purpose:** Real-time coaching feedback

**Input validation:**
- Question and answer required
- Context helpful but optional

**Claude interaction:**
- System: Feedback coaching principles
- User: Question, answer, interview context
- No tools needed (feedback is generation only)
- Response: Structured feedback JSON

**Error handling:**
- Invalid request → 400
- Claude API failure → 500 with error message
- Parse error → 500 with helpful message

## Frontend Architecture

### Component Responsibilities

**InputScreen**
- Form inputs for interview details
- Mode selection (quick/deep)
- Validation before submission
- Loading state handling

**LoadingScreen**
- Multi-step progress visualization
- ~2 second transitions between steps
- Shows what Claude is analyzing

**PrepDocView**
- Tabbed interface (Intro/Stories/Questions/Watch)
- Rich formatting with coaching tips
- "Start Mock Interview" trigger

**MockQAView**
- Question display
- Answer textarea
- Submit answer flow
- Feedback display (strengths/improvements/tips)
- Question navigation (prev/next)

**FeedbackView**
- Stats dashboard (questions answered, patterns)
- Expandable Q&A feedback review
- Next steps recommendations
- Reset to start new prep

### Hook Pattern

The `useInterviewPrep` hook centralizes:
- State management
- API calling logic
- Navigation between screens
- Data persistence during session

```typescript
const {
  state,                      // Current AppState
  handleGeneratePrep,         // Prep input → API call
  handleStartMockInterview,   // Enter mock interview
  handleSubmitAnswer,         // Answer → feedback API
  handleNextQuestion,         // Navigate questions
  handlePrevQuestion,
  handleGoToFeedback,         // View final debrief
  handleReset                 // Start over
} = useInterviewPrep()
```

## Styling Strategy

### Tailwind CSS

- **Colors**: Indigo/purple gradient for primary action
- **Spacing**: Consistent 4px/8px scale
- **Responsive**: Mobile-first approach
- **Components**: Reusable Card/Badge UI elements

### Design Tokens

```css
Primary: #6366f1 (Indigo)
Primary Dark: #4f46e5
Accent: #a78bfa (Purple)
Gradient: linear-gradient(135deg, #6366f1 → #a78bfa)
```

### Component Styling

- Cards: Border, shadow, rounded corners
- Buttons: Gradient backgrounds with hover states
- Inputs: Focus states with color transition
- Typography: System font stack with -webkit-font-smoothing

## Error Handling Strategy

### Frontend

- Form validation before submission
- Error display in state
- Graceful degradation (show input form on error)
- Console logging for debugging

### Backend

- Input validation (required fields)
- Try/catch around Claude API calls
- Detailed error messages with context
- Structured error responses with status codes

## Performance Considerations

### Frontend
- Components use `'use client'` for client-side rendering
- No unnecessary re-renders (useState for form state)
- Lazy-loaded components (imported in page.tsx)

### Backend
- One Claude API call per endpoint
- Streaming not implemented (could add for large responses)
- JSON parsing with regex (fast, simple)
- No database queries (stateless)

### Network
- JSON payloads are reasonable size (~5-10KB response)
- API calls are non-blocking (using async/await)
- No polling (uses form submission pattern)

## Scalability Notes

### Current Architecture
- Single user, single session
- No persistence (data lost on refresh)
- Stateless API routes
- No authentication required

### Future Enhancements
- Add user authentication (Clerk, Auth0)
- Store prep history in database
- Persist feedback between sessions
- User profiles with interview history
- Real-time WebSocket for streaming
- Video recording integration

## Security Considerations

### Current Implementation
- API key stored in server env (never exposed to client)
- No authentication (demo/prototype mode)
- No sensitive data stored
- Standard Next.js security practices

### Production Recommendations
- Add user authentication
- Rate limit API endpoints
- Add CORS if needed
- Validate and sanitize all inputs
- Monitor API key usage
- Add error tracking (Sentry)
- Use HTTPS in production
