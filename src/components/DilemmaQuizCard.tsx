import React from 'react';
import { Dilemma } from '../types';
import { HelpCircle, Sparkles, CheckCircle2 } from 'lucide-react';

interface DilemmaQuizCardProps {
  dilemma: Dilemma;
  currentIndex: number;
  totalCount: number;
  onSelectOption: (option: 'A' | 'B') => void;
}

export const DilemmaQuizCard: React.FC<DilemmaQuizCardProps> = ({
  dilemma,
  currentIndex,
  totalCount,
  onSelectOption,
}) => {
  const progressPercent = Math.round(((currentIndex + 1) / totalCount) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10">
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 mb-2">
          <span className="flex items-center gap-1.5 text-violet-700">
            <Sparkles className="w-4 h-4 text-violet-500" />
            딜레마 {currentIndex + 1} / {totalCount}
          </span>
          <span className="text-slate-500">{progressPercent}% 완료</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div
            className="h-full bg-gradient-to-r from-violet-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Dilemma Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg shadow-slate-100 mb-8 relative overflow-hidden">
        {/* Category Pill */}
        <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${
              dilemma.badge_color || 'bg-violet-100 text-violet-700 border-violet-200'
            }`}
          >
            {dilemma.category}
          </span>
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> 정답이 없는 딜레마입니다
          </span>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 leading-snug">
          {dilemma.title}
        </h2>

        {/* Situation Text (2-4 sentences in clear box) */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-slate-700 text-base sm:text-lg leading-relaxed mb-8">
          <p className="font-normal">{dilemma.situation_text}</p>
        </div>

        {/* Question Prompt */}
        <p className="text-center font-bold text-slate-800 text-base sm:text-lg mb-6">
          👉 당신이 결정권자라면 어느 선택지를 고르시겠습니까?
        </p>

        {/* Two Options (A & B) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Option A */}
          <button
            onClick={() => onSelectOption('A')}
            id={`option-a-btn-dilemma-${dilemma.id}`}
            className="group relative bg-violet-50/60 hover:bg-violet-100/80 active:bg-violet-200 border-2 border-violet-200 hover:border-violet-400 rounded-2xl p-5 text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-violet-600 text-white font-extrabold text-sm shadow-sm group-hover:scale-110 transition-transform">
                  A
                </span>
                <span className="text-xs font-bold text-violet-600 group-hover:underline">
                  선택하기 →
                </span>
              </div>
              <p className="text-slate-800 font-semibold text-base sm:text-lg leading-snug">
                {dilemma.option_a_text}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-violet-200/60 flex items-center gap-1 text-xs text-violet-700 font-medium opacity-80">
              <CheckCircle2 className="w-3.5 h-3.5" />
              클릭 시 즉시 선택 저장
            </div>
          </button>

          {/* Option B */}
          <button
            onClick={() => onSelectOption('B')}
            id={`option-b-btn-dilemma-${dilemma.id}`}
            className="group relative bg-emerald-50/60 hover:bg-emerald-100/80 active:bg-emerald-200 border-2 border-emerald-200 hover:border-emerald-400 rounded-2xl p-5 text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-emerald-600 text-white font-extrabold text-sm shadow-sm group-hover:scale-110 transition-transform">
                  B
                </span>
                <span className="text-xs font-bold text-emerald-600 group-hover:underline">
                  선택하기 →
                </span>
              </div>
              <p className="text-slate-800 font-semibold text-base sm:text-lg leading-snug">
                {dilemma.option_b_text}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-emerald-200/60 flex items-center gap-1 text-xs text-emerald-700 font-medium opacity-80">
              <CheckCircle2 className="w-3.5 h-3.5" />
              클릭 시 즉시 선택 저장
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
