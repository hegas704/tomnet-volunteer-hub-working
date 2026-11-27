import { useEffect, useMemo, useState } from 'react';
import { QuestionnaireScreen } from './components/QuestionnaireScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import { AnswersState, QUESTIONS, createInitialAnswers } from './data/questions';
import { OpportunitiesDataset, OpportunityRecord } from './types/opportunity';
import { matchOpportunities } from './utils/matching';
import { generateVolunteerPdfReport } from './utils/pdfReport';

type Screen = 'welcome' | 'questionnaire' | 'results';

const OPPORTUNITIES_URL = '/assets/aistudio/tomnet_opportunities_1e765c03.json';

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<AnswersState>(createInitialAnswers);
  const [volunteerName, setVolunteerName] = useState<string>('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [opportunities, setOpportunities] = useState<OpportunityRecord[]>([]);
  const [isLoadingOpportunities, setIsLoadingOpportunities] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetch(OPPORTUNITIES_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load volunteering opportunities.');
        }
        return response.json() as Promise<OpportunitiesDataset>;
      })
      .then((data) => {
        if (!isCancelled) {
          setOpportunities(Array.isArray(data.opportunities) ? data.opportunities : []);
          setIsLoadingOpportunities(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setLoadError('Unable to load the opportunities list. Please try again.');
          setIsLoadingOpportunities(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const matches = useMemo(() => {
    if (screen !== 'results' || opportunities.length === 0) {
      return [];
    }
    return matchOpportunities(opportunities, answers);
  }, [screen, opportunities, answers]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStart = () => {
    setAnswers(createInitialAnswers());
    setVolunteerName('');
    setCurrentIndex(0);
    setScreen('questionnaire');
    scrollToTop();
  };

  const handleStartNewPerson = () => {
    setAnswers(createInitialAnswers());
    setVolunteerName('');
    setCurrentIndex(0);
    setScreen('welcome');
    scrollToTop();
  };

  const handleCreatePdf = async () => {
    if (isGeneratingPdf || matches.length === 0) return;
    setIsGeneratingPdf(true);
    try {
      await generateVolunteerPdfReport(volunteerName, answers, matches);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleSelectSingle = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleToggleMultiple = (questionId: string, value: string) => {
    setAnswers((prev) => {
      const existing = Array.isArray(prev[questionId]) ? prev[questionId] : [];
      let updated: string[];

      if (value === 'No preference') {
        updated = existing.includes('No preference') ? [] : ['No preference'];
      } else {
        const withoutNoPreference = existing.filter((item) => item !== 'No preference');
        updated = withoutNoPreference.includes(value)
          ? withoutNoPreference.filter((item) => item !== value)
          : [...withoutNoPreference, value];
      }

      return {
        ...prev,
        [questionId]: updated,
      };
    });
  };

  const handleTextChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      setScreen('welcome');
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
    scrollToTop();
  };

  const handleAdvance = () => {
    if (currentIndex >= QUESTIONS.length - 1) {
      setScreen('results');
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
    scrollToTop();
  };

  const handleBackToQuestions = () => {
    setCurrentIndex(QUESTIONS.length - 1);
    setScreen('questionnaire');
    scrollToTop();
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F4F5F7] text-[#1D2430]">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-[#E5E8EE]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-8">
          <span className="text-lg sm:text-xl font-semibold tracking-tight text-[#004575] whitespace-nowrap shrink-0">
            TOMNET
          </span>

          {screen !== 'welcome' && (
            <button
              type="button"
              onClick={handleStartNewPerson}
              className="min-h-[44px] px-4 py-2 rounded-xl text-sm sm:text-base font-medium text-[#004575] hover:bg-[#004575]/[0.06] active:scale-[0.98] transition-all duration-150 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#C7982C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start New Person
            </button>
          )}
        </div>
      </header>

      <main
        className={`flex-1 flex flex-col items-center px-4 sm:px-6 py-6 sm:py-10 ${
          screen === 'results' ? 'justify-start' : 'justify-center'
        }`}
      >
        {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}

        {screen === 'questionnaire' && (
          <QuestionnaireScreen
            question={QUESTIONS[currentIndex]}
            totalQuestions={QUESTIONS.length}
            answers={answers}
            onSelectSingle={handleSelectSingle}
            onToggleMultiple={handleToggleMultiple}
            onTextChange={handleTextChange}
            onBack={handleBack}
            onContinue={handleAdvance}
            onSkip={handleAdvance}
          />
        )}

        {screen === 'results' && (
          <ResultsScreen
            matches={matches}
            isLoading={isLoadingOpportunities}
            loadError={loadError}
            volunteerName={volunteerName}
            isGeneratingPdf={isGeneratingPdf}
            onVolunteerNameChange={setVolunteerName}
            onCreatePdf={handleCreatePdf}
            onBackToQuestions={handleBackToQuestions}
            onStartNewPerson={handleStartNewPerson}
          />
        )}
      </main>
    </div>
  );
}
