/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { QuestionCard } from './components/QuestionCard';
import { QuizHeader } from './components/QuizHeader';
import { ResultCard } from './components/ResultCard';
import { QUIZ_QUESTIONS } from './data/questions';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasChecked, setHasChecked] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUIZ_QUESTIONS.length - 1;

  const score = userAnswers.reduce((acc, answerIndex, idx) => {
    return answerIndex === QUIZ_QUESTIONS[idx]?.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasChecked) return;
    setSelectedOption(optionIndex);
    setShowValidationError(false);
  };

  const handlePrimaryAction = () => {
    if (!hasChecked) {
      if (selectedOption === null) {
        setShowValidationError(true);
        return;
      }

      setUserAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = selectedOption;
        return next;
      });
      setHasChecked(true);
      setShowValidationError(false);
      return;
    }

    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setHasChecked(false);
      setShowValidationError(false);
    } else {
      setIsComplete(true);
    }
  };

  const handleRetake = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasChecked(false);
    setShowValidationError(false);
    setUserAnswers([]);
    setIsComplete(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-gutter-lg py-section bg-light-surface text-light-on-surface">
      <main className="w-full max-w-2xl flex flex-col gap-gutter-xl">
        <QuizHeader
          currentIndex={currentIndex}
          totalQuestions={QUIZ_QUESTIONS.length}
          isComplete={isComplete}
        />

        {isComplete ? (
          <ResultCard
            questions={QUIZ_QUESTIONS}
            userAnswers={userAnswers}
            score={score}
            onRetake={handleRetake}
          />
        ) : (
          <QuestionCard
            question={currentQuestion}
            selectedOption={selectedOption}
            hasChecked={hasChecked}
            showValidationError={showValidationError}
            isLastQuestion={isLastQuestion}
            onSelectOption={handleSelectOption}
            onPrimaryAction={handlePrimaryAction}
          />
        )}
      </main>
    </div>
  );
}
