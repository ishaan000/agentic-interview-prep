'use client'

import { InputScreen } from '@/components/InputScreen'
import { LoadingScreen } from '@/components/LoadingScreen'
import { PrepDocView } from '@/components/PrepDocView'
import { MockQAView } from '@/components/MockQAView'
import { FeedbackView } from '@/components/FeedbackView'
import { useInterviewPrep } from '@/hooks/useInterviewPrep'

export default function Home() {
  const {
    state,
    handleGeneratePrep,
    handleStartMockInterview,
    handleSubmitAnswer,
    handleNextQuestion,
    handlePrevQuestion,
    handleGoToFeedback,
    handleReset,
  } = useInterviewPrep()

  const MOCK_QUESTIONS = [
    'Tell me about yourself.',
    'Why are you interested in this role?',
    'What are you looking for in your next opportunity?',
    'Describe a situation where you had to overcome a significant challenge at work.',
    'How do you approach working with cross-functional teams?',
    'What are your questions for me?',
  ]

  if (state.step === 'input') {
    return <InputScreen onSubmit={handleGeneratePrep} isLoading={false} />
  }

  if (state.step === 'loading') {
    return <LoadingScreen />
  }

  if (state.step === 'prep' && state.prepData) {
    return <PrepDocView data={state.prepData} onStartMockInterview={handleStartMockInterview} />
  }

  if (state.step === 'mock' && state.prepData) {
    const currentQuestion = MOCK_QUESTIONS[state.currentQuestionIndex]
    const currentFeedback = state.feedback[state.currentQuestionIndex]

    const isAllComplete =
      Object.keys(state.feedback).length === MOCK_QUESTIONS.length &&
      state.currentQuestionIndex === MOCK_QUESTIONS.length - 1

    return (
      <>
        <MockQAView
          prepData={state.prepData}
          currentQuestionIndex={state.currentQuestionIndex}
          userAnswer={state.answers[state.currentQuestionIndex]}
          feedback={currentFeedback}
          onAnswerSubmit={handleSubmitAnswer}
          onNext={() => {
            if (isAllComplete) {
              handleGoToFeedback()
            } else {
              handleNextQuestion()
            }
          }}
          onPrev={handlePrevQuestion}
          isLoading={false}
        />
        {isAllComplete && currentFeedback && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2">
            <button
              onClick={handleGoToFeedback}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg"
            >
              View Complete Debrief
            </button>
          </div>
        )}
      </>
    )
  }

  if (state.step === 'feedback' && state.prepData) {
    return <FeedbackView prepData={state.prepData} allFeedback={state.feedback} onReset={handleReset} />
  }

  return <InputScreen onSubmit={handleGeneratePrep} isLoading={false} />
}
