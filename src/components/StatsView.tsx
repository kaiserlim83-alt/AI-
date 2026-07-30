import React, { useState, useEffect } from 'react';
import { Dilemma, AggregatedStats, DemographicFilter, DilemmaReason } from '../types';
import { getAggregatedStats, getRecentReasons } from '../lib/supabase';
import { BarChart2, ChevronDown, ChevronUp, Users, MessageSquare, PlayCircle, Filter, RefreshCw, MessageCircle, Quote } from 'lucide-react';

interface StatsViewProps {
  dilemmas: Dilemma[];
  initialStatsMap: Record<string | number, AggregatedStats>;
  onStartQuiz: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
  dilemmas,
  initialStatsMap,
  onStartQuiz,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [expandedId, setExpandedId] = useState<string | number | null>(null);

  // Demographic Filters State
  const [filter, setFilter] = useState<DemographicFilter>({
    gender: '전체',
    ageGroup: '전체',
    occupation: '전체',
  });

  const [statsMap, setStatsMap] = useState<Record<string | number, AggregatedStats>>(initialStatsMap);
  const [reasonsMap, setReasonsMap] = useState<Record<string | number, DilemmaReason[]>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const categories = ['전체', ...Array.from(new Set(dilemmas.map((d) => d.category)))];

  const genderOptions = ['전체', '남성', '여성', '응답 안 함'];
  const ageOptions = ['전체', '10대', '20대', '30대', '40대', '50대', '60대 이상'];
  const occupationOptions = ['전체', '학생', '교사', '일반 직장인', '자영업', '기타'];

  // Refetch stats when demographic filter changes
  useEffect(() => {
    let isMounted = true;
    const fetchFilteredStats = async () => {
      setIsLoading(true);
      const updated = await getAggregatedStats(dilemmas, filter);
      if (isMounted) {
        setStatsMap(updated);
        setIsLoading(false);
      }
    };
    fetchFilteredStats();
    return () => {
      isMounted = false;
    };
  }, [filter, dilemmas]);

  // Fetch reasons when a dilemma card is expanded
  useEffect(() => {
    if (expandedId !== null && !reasonsMap[expandedId]) {
      getRecentReasons(expandedId).then((reasons) => {
        setReasonsMap((prev) => ({ ...prev, [expandedId]: reasons }));
      });
    }
  }, [expandedId, reasonsMap]);

  const filteredDilemmas =
    selectedCategory === '전체'
      ? dilemmas
      : dilemmas.filter((d) => d.category === selectedCategory);

  const toggleExpand = (id: string | number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleResetFilters = () => {
    setFilter({
      gender: '전체',
      ageGroup: '전체',
      occupation: '전체',
    });
    setSelectedCategory('전체');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      {/* Page Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm mb-1">
            <BarChart2 className="w-5 h-5" />
            AI 윤리 딜레마 종합 통계
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            딜레마별 응답 비율 및 인구통계 분석
          </h1>
        </div>

        <button
          onClick={onStartQuiz}
          id="stats-start-quiz-btn"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-md shadow-indigo-100 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer self-start md:self-auto"
        >
          <PlayCircle className="w-4 h-4" />
          <span>나도 직접 참여하기</span>
        </button>
      </div>

      {/* Demographic Filter Control Panel */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm mb-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
            <Filter className="w-4 h-4 text-violet-600" />
            <span>응답자 인구통계 그룹 필터링</span>
          </div>
          {(filter.gender !== '전체' || filter.ageGroup !== '전체' || filter.occupation !== '전체') && (
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-violet-600 hover:text-violet-800 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              필터 초기화
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Gender Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              성별
            </label>
            <select
              value={filter.gender}
              onChange={(e) => setFilter((f) => ({ ...f, gender: e.target.value }))}
              id="filter-gender-select"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer"
            >
              {genderOptions.map((g) => (
                <option key={g} value={g}>
                  {g === '전체' ? '성별: 전체' : g}
                </option>
              ))}
            </select>
          </div>

          {/* Age Group Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              연령대
            </label>
            <select
              value={filter.ageGroup}
              onChange={(e) => setFilter((f) => ({ ...f, ageGroup: e.target.value }))}
              id="filter-age-select"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              {ageOptions.map((a) => (
                <option key={a} value={a}>
                  {a === '전체' ? '연령대: 전체' : a}
                </option>
              ))}
            </select>
          </div>

          {/* Occupation Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              직업군
            </label>
            <select
              value={filter.occupation}
              onChange={(e) => setFilter((f) => ({ ...f, occupation: e.target.value }))}
              id="filter-occupation-select"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
            >
              {occupationOptions.map((o) => (
                <option key={o} value={o}>
                  {o === '전체' ? '직업: 전체' : o}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Applied Filter Status Badge */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-500 font-medium">적용된 조건:</span>
          <span className="px-2.5 py-1 rounded-md bg-violet-50 text-violet-700 font-bold">
            성별: {filter.gender}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 font-bold">
            연령대: {filter.ageGroup}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-bold">
            직업: {filter.occupation}
          </span>
          {isLoading && <span className="text-slate-400 font-medium animate-pulse ml-auto">통계 동기화 중...</span>}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 10 Dilemma List with Stats & Expandable Cards */}
      <div className="space-y-6">
        {filteredDilemmas.map((d) => {
          const stats = statsMap[d.id] || {
            count_a: 50,
            count_b: 50,
            total: 100,
            percent_a: 50,
            percent_b: 50,
          };
          const isExpanded = expandedId === d.id;

          return (
            <div
              key={d.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all"
            >
              {/* Card Top: Order & Category */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 font-extrabold text-xs flex items-center justify-center">
                    #{d.order_num}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      d.badge_color || 'bg-violet-100 text-violet-700 border-violet-200'
                    }`}
                  >
                    {d.category}
                  </span>
                </div>
                <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  해당 그룹 총 {stats.total}명 응답
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {d.title}
              </h3>

              {/* Situation Summary Preview */}
              <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                {d.situation_text}
              </p>

              {/* Percentage Bar */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 mb-4">
                <div className="h-7 w-full bg-slate-200 rounded-xl overflow-hidden flex font-bold text-xs text-white shadow-inner mb-2">
                  <div
                    className="bg-violet-600 flex items-center justify-center transition-all duration-500"
                    style={{ width: `${Math.max(stats.percent_a, 5)}%` }}
                  >
                    {stats.percent_a >= 12 && `A: ${stats.percent_a}%`}
                  </div>
                  <div
                    className="bg-emerald-600 flex items-center justify-center transition-all duration-500"
                    style={{ width: `${Math.max(stats.percent_b, 5)}%` }}
                  >
                    {stats.percent_b >= 12 && `B: ${stats.percent_b}%`}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-medium pt-1">
                  <div className="text-violet-800">
                    <span className="font-bold">A:</span> {d.option_a_text} ({stats.percent_a}%)
                  </div>
                  <div className="text-emerald-800">
                    <span className="font-bold">B:</span> {d.option_b_text} ({stats.percent_b}%)
                  </div>
                </div>
              </div>

              {/* Expand/Collapse Button */}
              <button
                onClick={() => toggleExpand(d.id)}
                id={`expand-dilemma-${d.id}-btn`}
                className="w-full pt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-violet-700 hover:text-violet-900 transition-colors cursor-pointer border-t border-slate-100"
              >
                <span>{isExpanded ? '상세 해설 및 토론 포인트 닫기' : '상세 해설 및 토론 포인트 펼쳐보기'}</span>
                {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {/* Expandable Section */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-4 animate-fadeIn">
                  <div className="bg-slate-50 p-4 rounded-2xl text-xs sm:text-sm text-slate-700 leading-relaxed border border-slate-200">
                    <strong className="text-slate-900 block mb-1">상황 전체 설명:</strong>
                    {d.situation_text}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-violet-50 text-violet-900 border border-violet-100">
                      <div className="font-bold mb-1">A 선택지 배경 논리:</div>
                      <div>{d.option_a_explanation}</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-100">
                      <div className="font-bold mb-1">B 선택지 배경 논리:</div>
                      <div>{d.option_b_explanation}</div>
                    </div>
                  </div>

                  {/* Discussion Prompt */}
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
                    <div className="font-bold flex items-center gap-1.5 mb-1 text-amber-900">
                      <MessageSquare className="w-4 h-4 text-amber-600" />
                      토론 및 대화용 추천 발문:
                    </div>
                    <p className="leading-relaxed">
                      "만약 선택지 A 또는 B를 적용했을 때 발생할 수 있는 부작용을 최소화할 수 있는 제3의 대안이나 법적 규제안이 있다면 무엇일까요?"
                    </p>
                  </div>

                  {/* Other Users' Reasons Section */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-violet-600" />
                        <span>다른 사람들의 선택 이유 (실제 응답 모음)</span>
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium">익명 무기명 응답</span>
                    </div>

                    {reasonsMap[d.id] && reasonsMap[d.id].length > 0 ? (
                      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                        {reasonsMap[d.id].map((reasonItem, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs text-xs space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                                reasonItem.selected_option === 'A' 
                                  ? 'bg-violet-100 text-violet-800' 
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}>
                                {reasonItem.selected_option} 선택
                              </span>
                              {(reasonItem.age_group || reasonItem.occupation) && (
                                <span className="text-[11px] text-slate-500 font-medium">
                                  {[reasonItem.age_group, reasonItem.occupation].filter(Boolean).join(' · ')}
                                </span>
                              )}
                            </div>
                            <p className="text-slate-800 leading-relaxed font-medium pt-0.5">
                              "{reasonItem.reason_text}"
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 py-2">
                        아직 작성된 이유가 없습니다. 첫 번째로 나의 선택 이유를 작성해보세요!
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
