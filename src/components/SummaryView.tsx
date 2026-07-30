import React from 'react';
import { Dilemma, UserEthicsProfile, AggregatedStats } from '../types';
import { Sparkles, RefreshCw, BarChart2, Share2, Check, Shield, Cpu, Heart, Scale } from 'lucide-react';

interface SummaryViewProps {
  dilemmas: Dilemma[];
  userChoices: Record<string | number, 'A' | 'B'>;
  profile: UserEthicsProfile;
  statsMap: Record<string | number, AggregatedStats>;
  onRestart: () => void;
  onViewStats: () => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({
  dilemmas,
  userChoices,
  profile,
  statsMap,
  onRestart,
  onViewStats,
}) => {
  const [copied, setCopied] = React.useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(
      `[AI 윤리 딜레마 진단 결과]\n나의 AI 윤리 성향: ${profile.title}\n"${profile.subtitle}"\nAI 윤리 딜레마에 참여해보세요!`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Top Banner */}
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-violet-100 text-violet-800 text-xs sm:text-sm font-bold mb-3">
          <Sparkles className="w-4 h-4 text-violet-600" />
          10개 AI 윤리 딜레마 진단 완료
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          나의 AI 윤리 가치관 성향 분석
        </h1>
      </div>

      {/* Main Profile Card */}
      <div className="bg-gradient-to-b from-violet-600 via-indigo-600 to-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl mb-10 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-violet-200 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-1">
            {profile.subtitle}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4">
            {profile.title}
          </h2>
          <p className="text-violet-100 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
            {profile.summary}
          </p>

          {/* Scores Breakdown Radar / Bars */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 mb-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-2">
              <div className="flex items-center justify-center text-amber-300 mb-1">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-xs text-violet-200 font-medium">기술 혁신성</div>
              <div className="text-xl font-black">{profile.scores.innovation}%</div>
            </div>

            <div className="text-center p-2">
              <div className="flex items-center justify-center text-emerald-300 mb-1">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-xs text-violet-200 font-medium">안전 규제성</div>
              <div className="text-xl font-black">{profile.scores.safety}%</div>
            </div>

            <div className="text-center p-2">
              <div className="flex items-center justify-center text-pink-300 mb-1">
                <Heart className="w-5 h-5" />
              </div>
              <div className="text-xs text-violet-200 font-medium">인간 존엄성</div>
              <div className="text-xl font-black">{profile.scores.humanism}%</div>
            </div>

            <div className="text-center p-2">
              <div className="flex items-center justify-center text-sky-300 mb-1">
                <Scale className="w-5 h-5" />
              </div>
              <div className="text-xs text-violet-200 font-medium">공정 권리성</div>
              <div className="text-xl font-black">{profile.scores.fairness}%</div>
            </div>
          </div>

          {/* Trait Bullet List */}
          <div className="space-y-2 mb-6">
            <h4 className="font-bold text-sm text-violet-200 uppercase tracking-wider mb-2">
              주요 가치관 특징
            </h4>
            {profile.traits.map((trait, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-violet-50">
                <span className="text-amber-300 font-bold">•</span>
                <span>{trait}</span>
              </div>
            ))}
          </div>

          {/* Recommendation */}
          <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-violet-100 italic leading-relaxed">
            💡 <strong>조언:</strong> {profile.recommendation}
          </div>
        </div>
      </div>

      {/* 10 Dilemmas Choice Summary Table / Cards */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center justify-between">
          <span>나의 10가지 선택 기록</span>
          <span className="text-xs font-normal text-slate-500">전체 결과와 비교</span>
        </h3>

        <div className="space-y-4">
          {dilemmas.map((d, idx) => {
            const choice = userChoices[d.id] || 'A';
            const stats = statsMap[d.id] || { percent_a: 50, percent_b: 50 };
            const isOptionA = choice === 'A';
            const userPercent = isOptionA ? stats.percent_a : stats.percent_b;

            return (
              <div
                key={d.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                      #{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-violet-700">
                      {d.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {d.title}
                  </h4>
                  <p className="text-xs text-slate-600">
                    선택: <strong className={isOptionA ? 'text-violet-700' : 'text-emerald-700'}>
                      [{choice}] {isOptionA ? d.option_a_text : d.option_b_text}
                    </strong>
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700">
                    {userPercent}% 사용자와 같은 선택
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          onClick={onRestart}
          id="summary-restart-btn"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>처음부터 다시하기</span>
        </button>

        <button
          onClick={onViewStats}
          id="summary-view-stats-btn"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <BarChart2 className="w-4 h-4" />
          <span>전체 통계 페이지로</span>
        </button>

        <button
          onClick={handleShare}
          id="summary-share-btn"
          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-violet-100 hover:bg-violet-200 text-violet-800 font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          <span>{copied ? '결과 복사 완료!' : '결과 공유하기'}</span>
        </button>
      </div>
    </div>
  );
};
