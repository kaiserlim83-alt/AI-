import React, { useState } from 'react';
import { Demographics } from '../types';
import { UserCheck, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface DemographicsViewProps {
  onComplete: (demographics: Demographics) => void;
  onBackToStart: () => void;
}

export const DemographicsView: React.FC<DemographicsViewProps> = ({
  onComplete,
  onBackToStart,
}) => {
  const [gender, setGender] = useState<Demographics['gender']>('응답 안 함');
  const [ageGroup, setAgeGroup] = useState<Demographics['ageGroup']>('20대');
  const [occupation, setOccupation] = useState<Demographics['occupation']>('일반 직장인');

  const genders: Demographics['gender'][] = ['남성', '여성', '응답 안 함'];
  const ageGroups: Demographics['ageGroup'][] = [
    '10대',
    '20대',
    '30대',
    '40대',
    '50대',
    '60대 이상',
  ];
  const occupations: Demographics['occupation'][] = [
    '학생',
    '교사',
    '일반 직장인',
    '자영업',
    '기타',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      gender,
      ageGroup,
      occupation,
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl shadow-slate-100">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-3 shadow-xs">
            <UserCheck className="w-6 h-6" />
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" /> 간단한 기본 정보 입력
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            참여자 인구통계 선택
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            집계 및 그룹별 통계 분석용으로만 사용되며, 모든 응답은 개인정보 저장 없이 완전 익명으로 처리됩니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 1. 성별 (Gender) */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-slate-800">
              1. 성별을 선택해주세요
            </label>
            <div className="grid grid-cols-3 gap-3">
              {genders.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  id={`gender-${g}-btn`}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    gender === g
                      ? 'bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-200 scale-[1.02]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* 2. 연령대 (Age Group) */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-slate-800">
              2. 연령대를 선택해주세요
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {ageGroups.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAgeGroup(a)}
                  id={`age-${a}-btn`}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    ageGroup === a
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200 scale-[1.02]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* 3. 직업 (Occupation) */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-slate-800">
              3. 직업군을 선택해주세요
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {occupations.map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOccupation(o)}
                  id={`occ-${o}-btn`}
                  className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    occupation === o
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-200 scale-[1.02]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy Note */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 bg-slate-50 py-2.5 px-4 rounded-xl border border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>이름/연락처 등 개인을 특정할 수 있는 정보는 일절 수집하지 않습니다.</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2 gap-4">
            <button
              type="button"
              onClick={onBackToStart}
              className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-colors"
            >
              이전으로
            </button>

            <button
              type="submit"
              id="start-dilemma-with-demo-btn"
              className="flex-1 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-600 text-white font-extrabold text-base shadow-lg shadow-indigo-100 hover:scale-[1.02] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>딜레마 시작하기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
