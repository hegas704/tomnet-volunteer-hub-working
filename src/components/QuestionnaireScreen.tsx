import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnswersState, Question } from '../data/questions';

interface QuestionnaireScreenProps {
  question: Question;
  totalQuestions: number;
  answers: AnswersState;
  onSelectSingle: (questionId: string, value: string) => void;
  onToggleMultiple: (questionId: string, value: string) => void;
  onTextChange: (questionId: string, value: string) => void;
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
}

export function QuestionnaireScreen({
  question,
  totalQuestions,
  answers,
  onSelectSingle,
  onToggleMultiple,
  onTextChange,
  onBack,
  onContinue,
  onSkip,
}: QuestionnaireScreenProps) {
  const isLastQuestion = question.number === totalQuestions;
  const progressPercent = (question.number / totalQuestions) * 100;
  const currentValue = answers[question.id];

  const isOptionSelected = (option: string): boolean => {
    if (question.type === 'single') {
      return currentValue === option;
    }
    if (question.type === 'multiple' && Array.isArray(currentValue)) {
      return currentValue.includes(option);
    }
    return false;
  };

  return (
    <section
      aria-labelledby={`question-${question.id}`}
      className="w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-5 sm:p-8 md:p-10"
    >
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="text-sm sm:text-base font-medium text-[#5B6779]">
            {question.helper}
          </span>
          <span className="text-sm sm:text-base font-semibold text-[#004575] tabular-nums whitespace-nowrap shrink-0">
            {question.number} / {totalQuestions}
          </span>
        </div>

        <div
          className="w-full h-2 bg-[#E9EDF2] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={question.number}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`Question ${question.number} of ${totalQuestions}`}
        >
          <div
            className="h-full bg-[#004575] rounded-full transition-all duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <h2
        id={`question-${question.id}`}
        className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#004575] leading-snug text-balance mb-6"
      >
        {question.number}. {question.prompt}
      </h2>

      {question.type === 'text' ? (
        <div>
          <label htmlFor={`input-${question.id}`} className="sr-only">
            {question.prompt}
          </label>
          <textarea
            id={`input-${question.id}`}
            rows={5}
            value={typeof currentValue === 'string' ? currentValue : ''}
            onChange={(e) => onTextChange(question.id, e.target.value)}
            placeholder={question.placeholder}
            className="w-full rounded-2xl border border-[#CBD3DF] bg-[#FAFBFD] px-4 py-3.5 text-base sm:text-lg text-[#1D2430] placeholder:text-[#7A869A] focus:bg-white focus:border-[#004575] focus:outline-none focus:ring-3 focus:ring-[#004575]/20 transition-colors resize-y min-h-[160px]"
          />
        </div>
      ) : (
        <div
          role={question.type === 'single' ? 'radiogroup' : 'group'}
          aria-labelledby={`question-${question.id}`}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5"
        >
          {question.options?.map((option) => {
            const selected = isOptionSelected(option);

            return (
              <button
                key={option}
                type="button"
                role={question.type === 'single' ? 'radio' : 'checkbox'}
                aria-checked={selected}
                onClick={() =>
                  question.type === 'single'
                    ? onSelectSingle(question.id, option)
                    : onToggleMultiple(question.id, option)
                }
                className={`group flex items-center justify-between gap-3 w-full min-h-[56px] px-4 sm:px-5 py-3.5 rounded-2xl text-left text-base sm:text-lg font-medium transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 cursor-pointer ${
                  selected
                    ? 'bg-[#004575]/[0.08] border-2 border-[#004575] text-[#004575] shadow-[0_2px_10px_rgba(0,69,117,0.08)]'
                    : 'bg-[#FAFBFD] border border-[#D8DEE8] text-[#1D2430] hover:bg-[#F1F4F8] hover:border-[#B8C2D1]'
                }`}
              >
                <span className="leading-snug">{option}</span>

                <span
                  aria-hidden="true"
                  className={`flex items-center justify-center shrink-0 transition-colors ${
                    question.type === 'single'
                      ? 'w-6 h-6 rounded-full border-2'
                      : 'w-6 h-6 rounded-lg border-2'
                  } ${
                    selected
                      ? 'bg-[#004575] border-[#004575] text-white'
                      : 'bg-white border-[#B9C3D2] text-transparent group-hover:border-[#8C99AD]'
                  }`}
                >
                  {question.type === 'single' ? (
                    selected ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#C7982C]" />
                    ) : null
                  ) : (
                    <Check className="w-4 h-4 stroke-[2.75]" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-[#ECEFF4] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-2xl border border-[#D4DBE6] bg-white text-[#334155] text-base sm:text-lg font-medium hover:bg-[#F3F5F8] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-3 ml-auto">
          <button
            type="button"
            onClick={onSkip}
            className="inline-flex items-center justify-center min-h-[52px] px-5 py-3 rounded-2xl text-[#4A5568] text-base sm:text-lg font-medium hover:bg-[#F1F4F8] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Skip
          </button>

          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 sm:px-7 py-3 rounded-2xl bg-[#004575] text-white text-base sm:text-lg font-semibold shadow-sm hover:bg-[#00365C] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isLastQuestion ? 'Find My Opportunities' : 'Continue'}</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
