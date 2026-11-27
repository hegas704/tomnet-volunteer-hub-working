import { AlertTriangle, ArrowLeft, FileDown, Info, RotateCcw } from 'lucide-react';
import { OpportunityMatch } from '../types/opportunity';

interface ResultsScreenProps {
  matches: OpportunityMatch[];
  isLoading: boolean;
  loadError: string | null;
  volunteerName: string;
  isGeneratingPdf: boolean;
  onVolunteerNameChange: (name: string) => void;
  onCreatePdf: () => void;
  onBackToQuestions: () => void;
  onStartNewPerson: () => void;
}

export function ResultsScreen({
  matches,
  isLoading,
  loadError,
  volunteerName,
  isGeneratingPdf,
  onVolunteerNameChange,
  onCreatePdf,
  onBackToQuestions,
  onStartNewPerson,
}: ResultsScreenProps) {
  return (
    <section
      aria-labelledby="results-heading"
      className="w-full max-w-3xl mx-auto space-y-5 sm:space-y-6"
    >
      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-6 sm:p-8 md:p-10">
        <div className="w-12 h-1.5 rounded-full bg-[#C7982C] mb-5" aria-hidden="true" />

        <h1
          id="results-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#004575] leading-tight text-balance"
        >
          {isLoading
            ? 'Finding suitable opportunities...'
            : matches.length > 0
              ? 'Recommended Volunteering Opportunities'
              : 'No close matches found'}
        </h1>

        {!isLoading && !loadError && (
          <p className="mt-2 text-base text-[#5B6779]">
            {matches.length > 0
              ? `Showing ${matches.length} ${matches.length === 1 ? 'opportunity' : 'opportunities'} ranked by suitability`
              : 'None of the 12 experimental opportunities matched your specific selections'}
          </p>
        )}

        <div className="mt-5 rounded-2xl bg-[#C7982C]/[0.10] border border-[#C7982C]/35 p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#8A6510] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm sm:text-base text-[#334155] leading-relaxed">
            <p className="font-semibold text-[#1D2430]">
              Opportunity details and current availability must be confirmed with the organisation.
            </p>
            <p className="mt-1 text-sm text-[#5B6779]">
              These records are experimental test entries, not verified current vacancies.
            </p>
          </div>
        </div>

        {!isLoading && !loadError && matches.length > 0 && (
          <div className="mt-6 pt-5 border-t border-[#ECEFF4] flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1 min-w-0">
              <label
                htmlFor="volunteer-name"
                className="block text-sm font-medium text-[#334155] mb-1.5"
              >
                Volunteer name (optional, for PDF report)
              </label>
              <input
                id="volunteer-name"
                type="text"
                value={volunteerName}
                onChange={(e) => onVolunteerNameChange(e.target.value)}
                placeholder="Enter volunteer's name"
                className="w-full min-h-[52px] rounded-2xl border border-[#CBD3DF] bg-[#FAFBFD] px-4 py-3 text-base text-[#1D2430] placeholder:text-[#7A869A] focus:bg-white focus:border-[#004575] focus:outline-none focus:ring-3 focus:ring-[#004575]/20 transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={onCreatePdf}
              disabled={isGeneratingPdf}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl bg-[#004575] text-white text-base sm:text-lg font-semibold shadow-sm hover:bg-[#00365C] active:scale-[0.98] disabled:opacity-60 transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-5 h-5" aria-hidden="true" />
              <span>{isGeneratingPdf ? 'Creating PDF...' : 'Create PDF'}</span>
            </button>
          </div>
        )}
      </div>

      {isLoading && (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-8 text-center text-base text-[#5B6779]">
          Loading opportunities...
        </div>
      )}

      {!isLoading && loadError && (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-6 sm:p-8 text-base text-[#9B2C2C]">
          {loadError}
        </div>
      )}

      {!isLoading && !loadError && matches.length === 0 && (
        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-6 sm:p-8 space-y-3">
          <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
            We couldn&apos;t find a strong match from the current experimental listings based on your
            selections, and we wouldn&apos;t want to recommend options that aren&apos;t a good fit.
          </p>
          <p className="text-base text-[#334155] leading-relaxed">
            Our friendly TOMNET staff would be happy to help you explore local volunteering options
            in person or over the phone. Please contact Wayne on{' '}
            <span className="font-semibold text-[#004575]">07 4638 9080</span> or email{' '}
            <span className="font-semibold text-[#004575]">wayne@tomnet.org.au</span>, or go back
            to adjust your answers.
          </p>
        </div>
      )}

      {!isLoading &&
        !loadError &&
        matches.map((item, index) => {
          const opp = item.opportunity;

          return (
            <article
              key={opp['Opportunity ID']}
              className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.06)] border border-[#E6E9EF] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#5B6779] mb-2">
                <span className="font-semibold text-[#004575] tabular-nums">
                  Option {index + 1}
                </span>
                <span aria-hidden="true">·</span>
                <span>{opp['Primary category']}</span>
                <span aria-hidden="true">·</span>
                <span>{opp.Location}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#004575] leading-snug text-balance">
                {opp.Opportunity}
              </h2>

              <p className="mt-1 text-base sm:text-lg font-medium text-[#334155]">
                {opp.Organisation}
              </p>

              <p className="mt-3 text-base text-[#1D2430] leading-relaxed">
                {opp['Activity description']}
              </p>

              <div className="mt-5 pt-5 border-t border-[#ECEFF4] space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#004575] mb-2">
                    Why this matches you
                  </h3>
                  <ul className="space-y-1.5 text-base text-[#334155] leading-relaxed list-disc pl-5">
                    {item.matchReasons.map((reason) => (
                      <li key={reason}>{reason}</li>
                    ))}
                  </ul>
                </div>

                {item.physicalFlags.length > 0 && (
                  <div className="rounded-2xl bg-[#FFF8E6] border border-[#E5C158] p-4 flex items-start gap-3">
                    <AlertTriangle
                      className="w-5 h-5 text-[#9A6B00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm sm:text-base text-[#5C4300] space-y-1">
                      <p className="font-semibold">Physical consideration to check</p>
                      {item.physicalFlags.map((flag) => (
                        <p key={flag}>{flag}</p>
                      ))}
                    </div>
                  </div>
                )}

                {item.checkFlags && item.checkFlags.length > 0 && (
                  <div className="rounded-2xl bg-[#FFF8E6] border border-[#E5C158] p-4 flex items-start gap-3">
                    <AlertTriangle
                      className="w-5 h-5 text-[#9A6B00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm sm:text-base text-[#5C4300] space-y-1">
                      <p className="font-semibold">Check or requirement warning</p>
                      {item.checkFlags.map((flag) => (
                        <p key={flag}>{flag}</p>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-1">
                  <h3 className="text-sm font-semibold text-[#004575] mb-2">
                    Requirements &amp; details to confirm
                  </h3>
                  <ul className="space-y-1.5 text-sm sm:text-base text-[#4A5568] leading-relaxed list-disc pl-5">
                    {item.detailsToConfirm.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                    <li>Contact details: {opp['Contact details']}.</li>
                  </ul>
                </div>
              </div>
            </article>
          );
        })}

      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,69,117,0.07)] border border-[#E6E9EF] p-5 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToQuestions}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 py-3 rounded-2xl border border-[#D4DBE6] bg-white text-[#334155] text-base sm:text-lg font-medium hover:bg-[#F3F5F8] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Back to Questions</span>
        </button>

        <button
          type="button"
          onClick={onStartNewPerson}
          className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-2xl bg-[#004575] text-white text-base sm:text-lg font-semibold shadow-sm hover:bg-[#00365C] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" aria-hidden="true" />
          <span>Start New Person</span>
        </button>
      </div>
    </section>
  );
}
