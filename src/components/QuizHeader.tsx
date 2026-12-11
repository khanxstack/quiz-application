interface QuizHeaderProps {
  currentIndex: number;
  totalQuestions: number;
  isComplete: boolean;
}

export function QuizHeader({
  currentIndex,
  totalQuestions,
  isComplete,
}: QuizHeaderProps) {
  const progressPercent = isComplete
    ? 100
    : Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <header className="flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-title-lg text-light-primary"
            aria-hidden="true"
          >
            terminal
          </span>
          <span className="font-headline text-title-lg text-light-on-surface">
            JavaScript Basics
          </span>
        </div>
        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums bg-light-surface-container px-gutter-md py-gutter-xs rounded-full whitespace-nowrap shrink-0">
          {isComplete
            ? 'Completed'
            : `Question ${currentIndex + 1} / ${totalQuestions}`}
        </span>
      </div>

      <div
        className="w-full h-2 bg-light-surface-container-highest rounded-full overflow-hidden"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
      >
        <div
          className="h-full w-full bg-light-primary rounded-full transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>
    </header>
  );
}
