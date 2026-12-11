import type { QuizQuestion } from '../data/questions';

interface ResultCardProps {
  questions: QuizQuestion[];
  userAnswers: number[];
  score: number;
  onRetake: () => void;
}

export function ResultCard({
  questions,
  userAnswers,
  score,
  onRetake,
}: ResultCardProps) {
  const total = questions.length;
  const pct = Math.round((score / total) * 100);

  const summaryMessage =
    score === total
      ? 'Perfect score. You nailed every JavaScript and DOM concept.'
      : score >= 3
        ? 'Solid foundation. Review any missed questions below before your next round.'
        : 'Good start. Check the answers below and retake the quiz to lock them in.';

  return (
    <section aria-live="polite">
      <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl sm:p-card-pad shadow-sm flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-md">
          <div className="inline-flex items-center self-start gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-tertiary-container text-light-on-tertiary-container">
            <span
              className="material-symbols-outlined text-body-lg"
              aria-hidden="true"
            >
              emoji_events
            </span>
            <span className="font-label text-label-md">Quiz complete</span>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface tabular-nums">
              {score} / {total}
            </h1>
            <span className="font-mono text-title-lg text-light-primary tabular-nums">
              {pct}%
            </span>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            {summaryMessage}
          </p>
        </header>

        <div className="flex flex-col gap-gutter-md">
          {questions.map((question, index) => {
            const pickedIndex = userAnswers[index];
            const isCorrect = pickedIndex === question.correctIndex;
            const pickedText = question.options[pickedIndex] ?? '—';
            const correctText = question.options[question.correctIndex];

            return (
              <div
                key={question.id}
                className="flex items-start justify-between gap-gutter-md p-gutter-lg rounded-default bg-light-surface-container-low border border-light-outline-variant"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <p className="font-body text-body-md text-light-on-surface">
                    {index + 1}. {question.prompt}
                  </p>
                  <p className="font-mono text-mono-md text-light-on-surface-variant break-words">
                    {isCorrect
                      ? `Your answer: ${pickedText}`
                      : `Your answer: ${pickedText} · Correct: ${correctText}`}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full font-label text-label-md shrink-0 whitespace-nowrap ${
                    isCorrect
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-error-container text-light-on-error-container'
                  }`}
                >
                  {isCorrect ? 'Correct' : 'Missed'}
                </span>
              </div>
            );
          })}
        </div>

        <footer className="flex items-center justify-end gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-[120ms] ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap"
          >
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              refresh
            </span>
            <span>Retake quiz</span>
          </button>
        </footer>
      </article>
    </section>
  );
}
