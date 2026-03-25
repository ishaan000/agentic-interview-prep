# Interview Prep Website

An AI-powered interview preparation platform built with Next.js and Claude API.

## Features

- **Personalized Interview Coaching**: Get tailored prep documents based on company, role, and interview stage
- **90-Second Intro Script**: AI-crafted introduction that leads with impact
- **Power Stories**: Recommended stories with coaching on how to tell them effectively
- **Company-Specific Questions**: Research questions that show genuine interest
- **Mock Interview Practice**: Practice with AI-powered feedback on your answers
- **Real-Time Feedback**: Coaching on strengths, improvements, and suggested phrasings

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Claude API (Anthropic)
- **Icons**: Lucide React

## Setup

### Prerequisites

- Node.js 18+ and npm
- Anthropic API key

### Installation

1. Clone the repository and navigate to the project:
```bash
cd interview-prep-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Anthropic API key to `.env.local`:
```
ANTHROPIC_API_KEY=your-api-key-here
```

### Running Locally

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-prep/       # AI prep generation endpoint
│   │   └── mock-interview/      # Interview feedback endpoint
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Main app component
│   └── globals.css              # Global styles
├── components/
│   ├── InputScreen.tsx          # Interview details form
│   ├── LoadingScreen.tsx        # Loading animation
│   ├── PrepDocView.tsx          # Prep document display
│   ├── MockQAView.tsx           # Mock interview Q&A
│   ├── FeedbackView.tsx         # Interview debrief
│   └── ui/                      # Reusable UI components
├── hooks/
│   └── useInterviewPrep.ts      # State management
├── lib/
│   ├── anthropic.ts             # Claude API client
│   ├── prompts.ts               # System prompts & tools
│   └── types.ts                 # TypeScript types
```

## API Routes

### POST /api/generate-prep

Generates personalized interview prep based on company and role details.

**Request:**
```json
{
  "company": "Anthropic",
  "role": "Senior Product Manager",
  "stage": "final",
  "interviewer": "Jane Smith",
  "jobDescription": "...",
  "notes": "...",
  "mode": "deep"
}
```

**Response:**
```json
{
  "context": { ... },
  "intro": "...",
  "stories": [ ... ],
  "questions": [ ... ],
  "watchFor": [ ... ]
}
```

### POST /api/mock-interview

Provides coaching feedback on interview answers.

**Request:**
```json
{
  "prepContext": { ... },
  "question": "Tell me about yourself",
  "userAnswer": "...",
  "questionIndex": 0
}
```

**Response:**
```json
{
  "coaching": "...",
  "strengths": [ ... ],
  "improvements": [ ... ],
  "suggestedPhrasing": "..."
}
```

## Coaching Principles

The platform is built on these evidence-based interview coaching principles:

1. **Lead with the punchline** - Start with recent, impactful work, not origin stories
2. **Quality over quantity** - One strong story beats three okay ones
3. **Go deep** - 2-3 deep points beat listing eight items
4. **Numbers matter** - Include scale, metrics, and impact figures
5. **Show research** - Ask company-specific questions
6. **Be authentic** - Honest "why I'm leaving" answers that set up company fit
7. **Structure thinking** - Explain reasoning before jumping to specifics

## Building for Production

```bash
npm run build
npm start
```

## Environment Variables

- `ANTHROPIC_API_KEY` - Your Anthropic API key (required)
- `NEXT_PUBLIC_API_URL` - API base URL (defaults to localhost:3000)

## License

MIT
