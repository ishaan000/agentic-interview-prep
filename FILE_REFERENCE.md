# File Reference Guide

Quick reference for every file in the project.

## Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies, scripts, project metadata |
| `tsconfig.json` | TypeScript compiler options, path aliases |
| `next.config.ts` | Next.js configuration, build settings |
| `tailwind.config.ts` | Tailwind CSS theme, colors, extensions |
| `postcss.config.mjs` | PostCSS plugins (tailwindcss, autoprefixer) |
| `.env.example` | Template for environment variables |
| `.gitignore` | Git ignore patterns |

## Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation, features, setup |
| `QUICKSTART.md` | Fast setup guide, development tips |
| `ARCHITECTURE.md` | Technical design, API patterns, state flow |
| `PROJECT_SUMMARY.md` | Complete project overview |
| `FILE_REFERENCE.md` | This file - quick reference guide |

## Application Entry Points

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout with metadata, HTML setup |
| `src/app/page.tsx` | Main app component, state router |
| `src/app/globals.css` | Global CSS, scrollbar, base styles |

## API Routes (Backend)

| File | Purpose |
|------|---------|
| `src/app/api/generate-prep/route.ts` | POST endpoint for AI prep generation |
| `src/app/api/mock-interview/route.ts` | POST endpoint for interview feedback |

## React Components (Frontend)

### Screen Components (Full Page)

| File | Purpose |
|------|---------|
| `src/components/InputScreen.tsx` | Interview details form and mode selector |
| `src/components/LoadingScreen.tsx` | Multi-step progress animation |
| `src/components/PrepDocView.tsx` | Tabbed prep document viewer |
| `src/components/MockQAView.tsx` | Interactive Q&A with feedback |
| `src/components/FeedbackView.tsx` | Interview debrief dashboard |

### UI Components (Reusable)

| File | Purpose |
|------|---------|
| `src/components/ui/Card.tsx` | Card container component (Card, CardHeader, CardContent, etc.) |
| `src/components/ui/Badge.tsx` | Badge/pill component with variants |

## Hooks (State Management)

| File | Purpose |
|------|---------|
| `src/hooks/useInterviewPrep.ts` | Main state hook for entire interview flow |

## Library Files (Utilities)

| File | Purpose |
|------|---------|
| `src/lib/anthropic.ts` | Claude API client, tool handling, response parsing |
| `src/lib/prompts.ts` | System prompts, tool definitions |
| `src/lib/types.ts` | TypeScript interfaces and types |

## File Purposes at a Glance

### If you want to...

**Customize the UI theme**
- Edit: `tailwind.config.ts`
- Edit: `src/app/globals.css`

**Modify coaching principles**
- Edit: `src/lib/prompts.ts` (system prompts)

**Change mock interview questions**
- Edit: `src/components/MockQAView.tsx` (MOCK_QUESTIONS array)
- Edit: `src/app/page.tsx` (MOCK_QUESTIONS array)

**Adjust API behavior**
- Edit: `src/app/api/generate-prep/route.ts`
- Edit: `src/app/api/mock-interview/route.ts`

**Change state management**
- Edit: `src/hooks/useInterviewPrep.ts`

**Add new features**
- Create component in `src/components/`
- Add types in `src/lib/types.ts`
- Add API route in `src/app/api/`

**Update documentation**
- README.md - User-facing docs
- QUICKSTART.md - Setup guide
- ARCHITECTURE.md - Technical details

## Component Relationships

```
app/layout.tsx (Root)
  └── app/page.tsx (Main App)
      ├── InputScreen
      ├── LoadingScreen
      ├── PrepDocView
      │   ├── ui/Card
      │   └── ui/Badge
      ├── MockQAView
      │   └── ui/Card
      └── FeedbackView
          ├── ui/Card
          └── ui/Badge

useInterviewPrep Hook
  ├── Calls /api/generate-prep
  ├── Calls /api/mock-interview
  └── Manages AppState

API Routes
├── /api/generate-prep/route.ts
│   └── Uses lib/anthropic.ts
│       └── Uses lib/prompts.ts
└── /api/mock-interview/route.ts
    └── Uses lib/anthropic.ts
        └── Uses lib/prompts.ts
```

## Data Flow

```
User Input (InputScreen)
    ↓
useInterviewPrep.handleGeneratePrep()
    ↓
POST /api/generate-prep
    ↓
Claude API (with tool_use)
    ↓
PrepData JSON Response
    ↓
PrepDocView (displays prep)
    ↓
User clicks "Start Mock Interview"
    ↓
MockQAView (first question)
    ↓
User submits answer
    ↓
useInterviewPrep.handleSubmitAnswer()
    ↓
POST /api/mock-interview
    ↓
Claude API (feedback generation)
    ↓
FeedbackEntry JSON Response
    ↓
MockQAView (displays coaching)
    ↓
Repeat for next questions
    ↓
FeedbackView (final debrief)
```

## Type Hierarchy

```
PrepInput ──→ /api/generate-prep
    ↓
PrepData ← ─┘
  ├── PrepContext
  ├── Story[]
  └── WatchForItem[]

MockInterviewRequest ──→ /api/mock-interview
    ↓
FeedbackEntry ← ─┘
  └── (coaching, strengths[], improvements[], suggestedPhrasing)

AppState (Hook)
  ├── PrepInput
  ├── PrepData
  ├── Record<number, string> (answers)
  ├── Record<number, FeedbackEntry> (feedback)
  └── (step, currentQuestionIndex, error)
```

## Development Workflow

### Common Tasks

**Run dev server**
```bash
npm run dev
```

**Type checking**
```bash
npm run type-check
```

**Build for production**
```bash
npm run build
```

**Start production server**
```bash
npm start
```

**Lint code**
```bash
npm run lint
```

### Editing Guide

**To modify component styling**: Edit the className strings in the .tsx file directly
**To modify themes**: Edit tailwind.config.ts
**To modify state flow**: Edit useInterviewPrep.ts
**To modify Claude behavior**: Edit prompts.ts
**To modify form fields**: Edit InputScreen.tsx
**To modify interview questions**: Edit MockQAView.tsx and page.tsx

## File Sizes Reference

- **Configuration files**: 0.5-1KB each
- **Component files**: 1-3KB each
- **API route files**: 1-2KB each
- **Hook file**: 2KB
- **Library files**: 1-4KB each
- **Total production code**: ~3,500 lines

## Import Paths

All imports use the `@/` alias which maps to `src/`:

```typescript
// Instead of relative paths:
import { InputScreen } from '../components/InputScreen'

// Use aliases:
import { InputScreen } from '@/components/InputScreen'

// Configured in tsconfig.json:
"baseUrl": ".",
"paths": { "@/*": ["./src/*"] }
```

## Testing Checklist

After setup, verify these work:

- [ ] `npm install` completes
- [ ] `npm run dev` starts server at localhost:3000
- [ ] Form submission with company/role works
- [ ] Loading screen displays 5 steps
- [ ] Prep document loads and shows all tabs
- [ ] Mock interview displays questions
- [ ] Answer submission returns feedback
- [ ] Feedback view shows debrief
- [ ] Reset button returns to input screen
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Build succeeds: `npm run build`

---

**Last Updated**: 2026-03-24
**Total Files**: 26
**Lines of Code**: ~3,500
