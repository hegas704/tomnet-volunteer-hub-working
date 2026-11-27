import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-6 sm:p-10 md:p-12"
    >
      <div className="w-14 h-1.5 rounded-full bg-[#C7982C] mb-6" aria-hidden="true" />

      <h1
        id="welcome-heading"
        className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#004575] leading-tight text-balance"
      >
        TOMNET Seniors Volunteering Hub
      </h1>

      <p className="mt-5 text-lg sm:text-xl text-[#334155] leading-relaxed">
        Welcome. Answer 12 quick questions about your interests, skills, and availability to help
        explore local volunteering options that suit you.
      </p>

      <p className="mt-4 text-base text-[#5B6779] leading-relaxed">
        You can skip any question and move back at any time to change your answers.
      </p>

      <div className="mt-8 pt-6 border-t border-[#ECEFF4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <span className="text-sm font-medium text-[#5B6779]">
          12 questions · Takes around 2 minutes
        </span>

        <button
          type="button"
          onClick={onStart}
          className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-8 py-3.5 rounded-2xl bg-[#004575] text-white text-lg font-semibold shadow-sm hover:bg-[#00365C] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Start</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
