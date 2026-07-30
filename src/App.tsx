import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StartView } from './components/StartView';
import { DemographicsView } from './components/DemographicsView';
import { DilemmaQuizCard } from './components/DilemmaQuizCard';
import { DilemmaResultCard } from './components/DilemmaResultCard';
import { SummaryView } from './components/SummaryView';
import { StatsView } from './components/StatsView';
import { SupabaseModal } from './components/SupabaseModal';
import { Dilemma, AggregatedStats, SupabaseConfig, Demographics } from './types';
import {
  getDilemmas,
  submitResponse,
  getAggregatedStats,
  getSavedSupabaseConfig,
} from './lib/supabase';
import { calculateEthicsProfile } from './lib/ethicsAnalysis';

export default function App() {
  const [activeView, setActiveView] = useState<'start' | 'demographics' | 'quiz' | 'result' | 'summary' | 'stats'>('start');
  const [dilemmas, setDilemmas] = useState<Dilemma[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userChoices, setUserChoices] = useState<Record<string | number, 'A' | 'B'>>({});
  const [demographics, setDemographics] = useState<Demographics>({
    gender: '응답 안 함',
    ageGroup: '20대',
    occupation: '일반 직장인',
  });
  const [statsMap, setStatsMap] = useState<Record<string | number, AggregatedStats>>({});
  const [supabaseConfig, setSupabaseConfig] = useState<SupabaseConfig>(getSavedSupabaseConfig());
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load Initial Dilemmas and Aggregated Stats
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const { dilemmas: loadedDilemmas } = await getDilemmas();
        setDilemmas(loadedDilemmas);

        const loadedStats = await getAggregatedStats(loadedDilemmas);
        setStatsMap(loadedStats);
      } catch (e) {
        console.error('Error loading initial data:', e);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [supabaseConfig.isConnected]);

  // Handle Option Select (A or B)
  const handleSelectOption = async (option: 'A' | 'B') => {
    const currentDilemma = dilemmas[currentQuestionIndex];
    if (!currentDilemma) return;

    // Save choice
    const newChoices = { ...userChoices, [currentDilemma.id]: option };
    setUserChoices(newChoices);

    // Save response with demographics in background & recalculate stats
    await submitResponse(currentDilemma.id, option, demographics);
    const updatedStats = await getAggregatedStats(dilemmas);
    setStatsMap(updatedStats);

    // Navigate to Result/Feedback screen for this dilemma
    setActiveView('result');
  };

  // Handle Next Dilemma or Summary Transition with optional reason text
  const handleNextDilemma = async (reasonText?: string) => {
    const currentDilemma = dilemmas[currentQuestionIndex];
    if (currentDilemma && reasonText && reasonText.trim().length > 0) {
      const option = userChoices[currentDilemma.id] || 'A';
      await submitResponse(currentDilemma.id, option, demographics, reasonText);
      const updatedStats = await getAggregatedStats(dilemmas);
      setStatsMap(updatedStats);
    }

    if (currentQuestionIndex < dilemmas.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setActiveView('quiz');
    } else {
      setActiveView('summary');
    }
  };

  // Restart Quiz
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserChoices({});
    setActiveView('demographics');
  };

  // Navigation Helper
  const handleNavigate = (view: 'start' | 'stats' | 'quiz') => {
    if (view === 'quiz') {
      setActiveView('demographics');
    } else {
      setActiveView(view);
    }
  };

  const currentDilemma = dilemmas[currentQuestionIndex];
  const userEthicsProfile = calculateEthicsProfile(userChoices);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col antialiased selection:bg-violet-200 selection:text-violet-900">
      {/* Top Navbar */}
      <Navbar
        activeView={activeView === 'demographics' ? 'quiz' : activeView}
        currentQuestionIndex={currentQuestionIndex}
        totalQuestions={dilemmas.length || 10}
        supabaseConfig={supabaseConfig}
        onNavigate={handleNavigate}
        onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
        onRestart={() => handleNavigate('start')}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <div className="w-10 h-10 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold">10가지 AI 윤리 딜레마를 불러오는 중입니다...</p>
          </div>
        ) : (
          <>
            {/* 1. Start View */}
            {activeView === 'start' && (
              <StartView
                onStartQuiz={() => setActiveView('demographics')}
                onViewStats={() => setActiveView('stats')}
                onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
                isConnectedToSupabase={supabaseConfig.isConnected}
              />
            )}

            {/* 2. Demographics Input View */}
            {activeView === 'demographics' && (
              <DemographicsView
                onComplete={(selectedDemographics) => {
                  setDemographics(selectedDemographics);
                  setCurrentQuestionIndex(0);
                  setUserChoices({});
                  setActiveView('quiz');
                }}
                onBackToStart={() => setActiveView('start')}
              />
            )}

            {/* 3. Quiz View */}
            {activeView === 'quiz' && currentDilemma && (
              <DilemmaQuizCard
                dilemma={currentDilemma}
                currentIndex={currentQuestionIndex}
                totalCount={dilemmas.length}
                onSelectOption={handleSelectOption}
              />
            )}

            {/* 4. Result View (Immediately after choosing option - explanations without stats) */}
            {activeView === 'result' && currentDilemma && (
              <DilemmaResultCard
                dilemma={currentDilemma}
                userChoice={userChoices[currentDilemma.id] || 'A'}
                currentIndex={currentQuestionIndex}
                totalCount={dilemmas.length}
                onNext={handleNextDilemma}
              />
            )}

            {/* 5. Completion Summary View */}
            {activeView === 'summary' && (
              <SummaryView
                dilemmas={dilemmas}
                userChoices={userChoices}
                profile={userEthicsProfile}
                statsMap={statsMap}
                onRestart={handleRestart}
                onViewStats={() => setActiveView('stats')}
              />
            )}

            {/* 6. Stats View (Standalone Page with Demographic Filters) */}
            {activeView === 'stats' && (
              <StatsView
                dilemmas={dilemmas}
                initialStatsMap={statsMap}
                onStartQuiz={() => setActiveView('demographics')}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© AI 윤리 딜레마 인터랙티브 탐구 - 학생, 교사, 일반 성인을 위한 윤리 토론 플랫폼</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSupabaseModalOpen(true)}
              className="text-purple-600 hover:underline font-semibold"
            >
              Supabase DB 설정
            </button>
            <button
              onClick={() => setActiveView('stats')}
              className="text-slate-600 hover:underline"
            >
              전체 통계
            </button>
          </div>
        </div>
      </footer>

      {/* Supabase Connection & SQL Modal */}
      <SupabaseModal
        isOpen={isSupabaseModalOpen}
        config={supabaseConfig}
        onClose={() => setIsSupabaseModalOpen(false)}
        onConfigSaved={(newConfig) => {
          setSupabaseConfig(newConfig);
          setIsSupabaseModalOpen(false);
        }}
      />
    </div>
  );
}
