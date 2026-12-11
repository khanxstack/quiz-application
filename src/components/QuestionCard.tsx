import type { QuizQuestion } from '../data/questions';

interface QuestionCardProps {
  question: QuizQuestion;
  selectedOption: number | null;
  hasChecked: boolean;
  showValidationError: boolean;
  isLastQuestion: boolean;
  onSelectOption: (index: number) => void;
  onPrimaryAction: () => void;
}

export function QuestionCard({
  question,
  selectedOption,
  hasChecked,
  showValidationError,
  isLastQuestion,
  onSelectOption,
  onPrimaryAction,
}: QuestionCardProps) {
  const isCorrect = selectedOption === question.correctIndex;

  const actionLabel = !hasChecked
    ? 'Check answer'
    : isLastQuestion
      ? 'See results'
      : 'Next question';

  const helperText = !hasChecked
    ? 'Choose one option to check your answer'
    : isLastQuestion
      ? 'Review your feedback, then view your score'
      : 'Review your feedback, then continue';

  return (
    <section aria-live="polite">
      <article className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl sm:p-card-pad shadow-sm flex flex-col gap-gutter-xl">
        <header className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-md text-light-primary">
            {question.topic}
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
            {question.prompt}
          </h1>
        </header>

        <fieldset className="flex flex-col gap-gutter-md" disabled={hasChecked}>
          <legend className="sr-only">Choose one answer</legend>
          <div className="flex flex-col gap-gutter-md">
            {question.options.map((optionText, idx) => {
              const isSelected = selectedOption === idx;
              const isOptionCorrect = idx === question.correctIndex;

              let cardClasses =
                'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low cursor-pointer';
              let radioClasses = 'accent-light-primary';

              if (hasChecked) {
                if (isOptionCorrect) {
                  cardClasses =
                    'border-2 border-success bg-success-container text-on-success-container cursor-default';
                  radioClasses = 'accent-success';
                } else if (isSelected) {
                  cardClasses =
                    'border-2 border-light-error bg-light-error-container text-light-on-error-container cursor-default';
                  radioClasses = 'accent-light-error';
                } else {
                  cardClasses =
                    'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant opacity-70 cursor-default';
                }
              } else if (isSelected) {
                cardClasses =
                  'border-2 border-light-primary bg-light-secondary-container text-light-on-secondary-container cursor-pointer';
              }

              return (
                <label
                  key={optionText}
                  className={`flex items-center gap-gutter-lg p-gutter-lg rounded-default transition-colors duration-[120ms] ease-out ${cardClasses}`}
                >
                  <input
                    type="radio"
                    name={`quiz-option-${question.id}`}
                    value={idx}
                    checked={isSelected}
                    disabled={hasChecked}
                    onChange={() => onSelectOption(idx)}
                    className={`w-5 h-5 shrink-0 border-light-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${radioClasses}`}
                  />
                  <span className="font-body text-body-lg">{optionText}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {showValidationError && !hasChecked && (
          <div
            role="alert"
            className="flex items-center gap-gutter-md px-gutter-lg py-gutter-md rounded-default bg-light-error-container text-light-on-error-container"
          >
            <span
              className="material-symbols-outlined text-title-lg shrink-0"
              aria-hidden="true"
            >
              error
            </span>
            <span className="font-body text-body-md">
              Select an answer before continuing to the next question.
            </span>
          </div>
        )}

        {hasChecked && (
          <div
            role="status"
            className={`flex items-start gap-gutter-md px-gutter-lg py-gutter-md rounded-default ${
              isCorrect
                ? 'bg-success-container text-on-success-container'
                : 'bg-light-error-container text-light-on-error-container'
            }`}
          >
            <span
              className="material-symbols-outlined text-title-lg shrink-0"
              aria-hidden="true"
            >
              {isCorrect ? 'check_circle' : 'cancel'}
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg">
                {isCorrect ? 'Correct' : 'Not quite'}
              </span>
              <p className="font-body text-body-md text-pretty">
                {question.explanation}
              </p>
            </div>
          </div>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-lg border-t border-light-outline-variant">
          <span className="font-body text-body-md text-light-on-surface-variant">
            {helperText}
          </span>
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-[120ms] ease-out hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>{actionLabel}</span>
            <span
              className="material-symbols-outlined text-title-lg"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        </footer>
      </article>
    </section>
  );
}
