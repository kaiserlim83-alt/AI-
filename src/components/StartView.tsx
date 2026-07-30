import React from 'react';
import { Sparkles, BarChart2, BookOpen, Users, Brain, ShieldCheck, ArrowRight, HeartHandshake } from 'lucide-react';

interface StartViewProps {
  onStartQuiz: () => void;
  onViewStats: () => void;
  onOpenSupabaseModal: () => void;
  isConnectedToSupabase: boolean;
}

export const StartView: React.FC<StartViewProps> = ({
  onStartQuiz,
  onViewStats,
  onOpenSupabaseModal,
  isConnectedToSupabase,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Target Badge */}
      <div className="flex justify-center mb-6">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-xs sm:text-sm font-semibold shadow-xs">
          <Users className="w-4 h-4 text-violet-600" />
          학생 · 교사 · 일반 성인 누구나 함께하는 탐구
        </span>
      </div>

      {/* Main Title & Hero Intro */}
      <div className="text-center space-y-4 mb-10">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          인공지능 시대를 위한 <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">
            AI 윤리 딜레마 10
          </span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          정답이 정해져 있지 않은 10가지 현실적인 AI 윤리 상황에서 선택해보고, <br className="hidden sm:inline" />
          다른 사람들의 통계 및 찬반 논리와 비교하며 나의 윤리 성향을 알아봅시다.
        </p>
      </div>

      {/* Main Action Buttons (Primary CTAs) */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
        {/* Button 1: Start Dilemma */}
        <button
          onClick={onStartQuiz}
          id="start-quiz-btn"
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-3 group cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
          <span>딜레마 참여하기</span>
          <ArrowRight className="w-5 h-5 opacity-80 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Button 2: View Stats Only */}
        <button
          onClick={onViewStats}
          id="view-stats-btn"
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-2 border-emerald-200 font-bold text-lg hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-3 cursor-pointer"
        >
          <BarChart2 className="w-5 h-5 text-emerald-600" />
          <span>통계만 바로보기</span>
        </button>
      </div>

      {/* Database Connection Note Banner */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-700">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${isConnectedToSupabase ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
          <span>
            {isConnectedToSupabase
              ? 'Supabase 데이터베이스에 실시간 연결되었습니다.'
              : '현재 데모 모드로 작동 중입니다. Supabase를 연결하면 내 DB에 응답을 저장할 수 있습니다.'}
          </span>
        </div>
        <button
          onClick={onOpenSupabaseModal}
          id="start-supabase-settings-btn"
          className="text-xs font-semibold text-violet-700 hover:text-violet-900 underline whitespace-nowrap"
        >
          Supabase 연동 및 SQL 가이드 →
        </button>
      </div>

      {/* 3 Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center mb-4">
            <Brain className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-lg mb-2">10가지 폭넓은 주제</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            자율주행, AI 채용, 의료 진단, 안면인식 감시, 생성형 AI 저작권, 딥페이크, 학업 윤리, 감정형 챗봇, 추천 알고리즘, 군사 무기까지 다채롭게 포함됩니다.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
            <BarChart2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-lg mb-2">인구통계 필터 & 통계</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            10개 딜레마 완료 후, 전체 응답자 및 성별·연령·직업군별 통계(%)와 찬반 논리를 다양하게 분석·비교할 수 있습니다.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-lg mb-2">나만의 윤리 성향 요약</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            10개의 딜레마를 완료하면 나의 가치관 중심축(혁신성, 안전성, 인간중심성, 공정성)을 다각도로 진단해 줍니다.
          </p>
        </div>
      </div>

      {/* Classroom / Workshop Usage Banner */}
      <div className="bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-indigo-500/10 rounded-2xl p-6 border border-violet-100 text-center">
        <h4 className="font-bold text-violet-900 text-base mb-1 flex items-center justify-center gap-2">
          <BookOpen className="w-5 h-5 text-violet-600" />
          학교 수업 & 윤리 토론 워크숍 활용 팁
        </h4>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          익명으로 참여하여 자유롭게 생각을 공유하고, 통계 페이지의 각 항목별 토론 발문 질문을 활용해 모둠 토론 활동으로 전개해보세요!
        </p>
      </div>
    </div>
  );
};
