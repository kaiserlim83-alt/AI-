import React, { useState, useEffect } from 'react';
import { Dilemma } from '../types';
import { ArrowRight, CheckCircle2, Scale, MessageSquareQuote, ShieldAlert, Edit3 } from 'lucide-react';

interface DilemmaResultCardProps {
  dilemma: Dilemma;
  userChoice: 'A' | 'B';
  currentIndex: number;
  totalCount: number;
  onNext: (reasonText?: string) => void;
}

export const DilemmaResultCard: React.FC<DilemmaResultCardProps> = ({
  dilemma,
  userChoice,
  currentIndex,
  totalCount,
  onNext,
}) => {
  const isLast = currentIndex === totalCount - 1;
  const [reasonText, setReasonText] = useState<string>('');

  // Reset reason input on new dilemma
  useEffect(() => {
    setReasonText('');
  }, [dilemma.id]);

  const handleNextSubmit = () => {
    onNext(reasonText.trim());
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-10">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-slate-100">
        {/* User Choice Confirmation Header */}
        <div className="flex items-center justify-between flex-wrap gap-2 pb-6 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xs text-slate-500 font-medium">선택 완료</span>
              <h3 className="text-lg font-bold text-slate-900 leading-tight">
                당신의 선택: <span className={userChoice === 'A' ? 'text-violet-600' : 'text-emerald-600'}>
                  선택지 {userChoice}
                </span>
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
            {dilemma.category}
          </span>
        </div>

        {/* Selected Option Highlight Text */}
        <div className={`p-4 rounded-2xl mb-8 border ${
          userChoice === 'A' 
            ? 'bg-violet-50 border-violet-200 text-violet-900' 
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}>
          <p className="font-semibold text-sm sm:text-base">
            "{userChoice === 'A' ? dilemma.option_a_text : dilemma.option_b_text}"
          </p>
        </div>

        {/* Discussion Points & Expert Viewpoints */}
        <div className="space-y-4 mb-8">
          <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Scale className="w-5 h-5 text-indigo-600" />
            윤리적 고려사항 및 생각할 거리
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Viewpoint A */}
            <div className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
              userChoice === 'A' ? 'bg-violet-50/80 border-violet-200 ring-2 ring-violet-500/20' : 'bg-slate-50/70 border-slate-200'
            }`}>
              <div className="font-bold text-violet-800 mb-1 flex items-center gap-1.5">
                <MessageSquareQuote className="w-4 h-4 text-violet-600" />
                선택지 A 관점 (핵심 논리)
              </div>
              <p className="text-slate-700">{dilemma.option_a_explanation}</p>
            </div>

            {/* Viewpoint B */}
            <div className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed ${
              userChoice === 'B' ? 'bg-emerald-50/80 border-emerald-200 ring-2 ring-emerald-500/20' : 'bg-slate-50/70 border-slate-200'
            }`}>
              <div className="font-bold text-emerald-800 mb-1 flex items-center gap-1.5">
                <MessageSquareQuote className="w-4 h-4 text-emerald-600" />
                선택지 B 관점 (핵심 논리)
              </div>
              <p className="text-slate-700">{dilemma.option_b_explanation}</p>
            </div>
          </div>
        </div>

        {/* Optional Choice Reason Input Box */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-8 space-y-3">
          <div className="flex items-center justify-between">
            <label htmlFor="reason-textarea" className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-violet-600" />
              왜 그렇게 선택했나요? <span className="text-xs font-normal text-slate-500">(선택 사항)</span>
            </label>
            <span className="text-xs font-semibold text-slate-400">
              {reasonText.length}/200자
            </span>
          </div>

          {/* Privacy Alert */}
          <div className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50/80 border border-amber-200 px-3 py-2 rounded-xl">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>개인정보(성함, 전화번호, 연락처 등)는 적지 말아주세요.</span>
          </div>

          {/* Textarea */}
          <textarea
            id="reason-textarea"
            value={reasonText}
            onChange={(e) => setReasonText(e.target.value.slice(0, 200))}
            rows={3}
            placeholder="예: 다수의 안전과 공익 보호가 더 중요하다고 생각해서"
            className="w-full p-3.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all resize-none"
          />
        </div>

        {/* Next Button */}
        <div className="flex justify-end">
          <button
            onClick={handleNextSubmit}
            id="result-next-btn"
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-indigo-100"
          >
            <span>{isLast ? '최종 윤리 성향 분석 보기' : '다음 딜레마로 이동'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
