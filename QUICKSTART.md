# Quick Start Guide

Get the Interview Prep website running in minutes.

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up Environment

Create `.env.local` and add your Anthropic API key:

```bash
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local
```

Get your API key from [console.anthropic.com](https://console.anthropic.com)

## 3. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 4. Test the Workflow

1. **Enter Interview Details**
   - Company: "Anthropic"
   - Role: "Product Manager"
   - Stage: "Final Round"
   - (Optional) Interviewer name and job description

2. **Choose Prep Mode**
   - Quick: 10-minute lightning prep
   - Deep: Comprehensive coaching

3. **Review Your Prep**
   - Your 90-second intro script
   - Power stories tailored to the role
   - Company-specific research questions
   - Watch-out topics and tactical advice

4. **Practice with Mock Interview**
   - Answer 6 standard interview questions
   - Get real-time AI coaching
   - Review strengths and areas for improvement
   - Read suggested phrasings

5. **View Complete Debrief**
   - Overall patterns and themes
   - Question-by-question feedback
   - Personalized next steps

## Architecture

### Frontend Flow
```
InputScreen
  → LoadingScreen
    → PrepDocView
      → MockQAView
        → FeedbackView
```

### API Calls
- **POST /api/generate-prep** - Uses Claude with tools (web_search, analyze_past_interviews)
- **POST /api/mock-interview** - Uses Claude for real-time coaching

### State Management
- `useInterviewPrep()` hook manages entire flow
- Stores prep data, answers, and feedback
- No external state library needed

## Key Files

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main app component with state routing |
| `src/lib/anthropic.ts` | Claude API client with tool handling |
| `src/lib/prompts.ts` | System prompts with coaching principles |
| `src/hooks/useInterviewPrep.ts` | State management for interview flow |
| `src/app/api/generate-prep/route.ts` | Prep generation endpoint |
| `src/app/api/mock-interview/route.ts` | Feedback endpoint |

## Development Tips

### Running TypeScript Check
```bash
npm run type-check
```

### Building for Production
```bash
npm run build
npm start
```

### Debugging API Calls
Check browser DevTools Network tab to see requests to `/api/generate-prep` and `/api/mock-interview`. Responses will include the full prep data and coaching feedback.

## Customization

### Modify Interview Questions
Edit `MOCK_QUESTIONS` array in:
- `src/components/MockQAView.tsx`
- `src/app/page.tsx`

### Change Styling
- Colors: `tailwind.config.ts` (primary/accent)
- Global styles: `src/app/globals.css`
- Component styles: Individual `.tsx` files

### Adjust Coaching Principles
Edit system prompts in `src/lib/prompts.ts`:
- `GENERATE_PREP_SYSTEM_PROMPT` - Interview prep logic
- `MOCK_INTERVIEW_SYSTEM_PROMPT` - Feedback logic

## Troubleshooting

### "ANTHROPIC_API_KEY is not set"
Make sure `.env.local` exists and has your key:
```bash
cat .env.local
```

### API returns JSON parse error
Check that Claude's response contains valid JSON. The API routes extract JSON from the response text (allowing for markdown formatting).

### Styles not loading
Clear Next.js cache:
```bash
rm -rf .next
npm run dev
```

## Production Deployment

### Vercel
```bash
vercel deploy
```

Set `ANTHROPIC_API_KEY` in Vercel environment variables.

### Other Platforms
Build locally:
```bash
npm run build
npm start
```

Ensure `ANTHROPIC_API_KEY` is set in production environment.

## Next Steps

- Customize the 6 mock interview questions
- Add interview history upload for past interview analysis
- Implement real web search integration
- Add user authentication and prep history
- Create shareable prep documents
- Add video recording for mock interviews
