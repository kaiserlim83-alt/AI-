import React from 'react';
import { Database, BarChart2, RefreshCw, Sparkles, Compass } from 'lucide-react';
import { SupabaseConfig } from '../types';

interface NavbarProps {
  activeView: 'start' | 'quiz' | 'result' | 'summary' | 'stats';
  currentQuestionIndex: number;
  totalQuestions: number;
  supabaseConfig: SupabaseConfig;
  onNavigate: (view: 'start' | 'stats' | 'quiz') => void;
  onOpenSupabaseModal: () => void;
  onRestart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  currentQuestionIndex,
  totalQuestions,
  supabaseConfig,
  onNavigate,
  onOpenSupabaseModal,
  onRestart,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <button
          onClick={() => onNavigate('start')}
          className="flex items-center gap-2.5 text-left group transition-transform active:scale-98"
          id="nav-logo-btn"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-500 via-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-base sm:text-lg leading-tight flex items-center gap-1.5">
              AI 윤리 딜레마
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                인터랙티브
              </span>
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              생각하고 선택하는 토론 장터
            </p>
          </div>
        </button>

        {/* Middle Progress Badge (When in quiz/result mode) */}
        {(activeView === 'quiz' || activeView === 'result') && (
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">
            <Sparkles className="w-3.5 h-3.5 text-violet-500 animate-pulse" />
            <span>진행률: <strong className="text-violet-600">{currentQuestionIndex + 1}</strong> / {totalQuestions}</span>
          </div>
        )}

        {/* Right Nav Controls */}
        <div className="flex items-center gap-2">
          {/* Stats Page Button */}
          <button
            onClick={() => onNavigate('stats')}
            id="nav-stats-btn"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              activeView === 'stats'
                ? 'bg-emerald-100 text-emerald-800 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <BarChart2 className="w-4 h-4 text-emerald-600" />
            <span>통계 보기</span>
          </button>

          {/* Supabase Status & Modal Trigger */}
          <button
            onClick={onOpenSupabaseModal}
            id="nav-supabase-btn"
            title="Supabase 데이터베이스 연동 설정"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all"
          >
            <Database className="w-4 h-4 text-purple-600" />
            <span className="hidden sm:inline">Supabase DB</span>
            <span
              className={`w-2 h-2 rounded-full ${
                supabaseConfig.isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'
              }`}
            />
          </button>

          {/* Restart Button */}
          {activeView !== 'start' && (
            <button
              onClick={onRestart}
              id="nav-restart-btn"
              title="처음부터 다시 시작하기"
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 text-xs sm:text-sm font-medium flex items-center gap-1 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">다시하기</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
