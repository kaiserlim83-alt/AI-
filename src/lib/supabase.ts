import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Dilemma, AggregatedStats, SupabaseConfig, UserResponse, Demographics, DemographicFilter, DilemmaReason } from '../types';
import { DEFAULT_DILEMMAS } from '../data/defaultDilemmas';

const STORAGE_KEY_URL = 'ai_ethics_supabase_url';
const STORAGE_KEY_KEY = 'ai_ethics_supabase_key';
const STORAGE_KEY_LOCAL_RESPONSES = 'ai_ethics_local_responses';

let supabaseClient: SupabaseClient | null = null;

// Default sample reasons to provide initial rich feedback in demo mode
const SAMPLE_REASONS: Record<number, DilemmaReason[]> = {
  1: [
    { dilemma_id: 1, selected_option: 'A', reason_text: '탑승자의 생명을 보장해야 소비자가 자율주행 기술을 안심하고 신뢰할 수 있다고 생각합니다.', age_group: '20대', occupation: '일반 직장인', gender: '남성' },
    { dilemma_id: 1, selected_option: 'B', reason_text: '전체 인명 피해 건수를 최소화하는 것이 공공의 안녕과 유티리티 윤리에 부합합니다.', age_group: '30대', occupation: '교사', gender: '여성' },
  ],
  2: [
    { dilemma_id: 2, selected_option: 'A', reason_text: '사람의 학연, 지연, 인맥 등 주관적 편견이 개입되는 것보다 데이터 정량 평가가 훨씬 더 공정합니다.', age_group: '10대', occupation: '학생', gender: '남성' },
    { dilemma_id: 2, selected_option: 'B', reason_text: 'AI 알고리즘도 과거 편향된 데이터로 학습했을 가능성이 높아 인간의 최종 재검증이 필수적입니다.', age_group: '40대', occupation: '일반 직장인', gender: '여성' },
  ],
  3: [
    { dilemma_id: 3, selected_option: 'A', reason_text: '의료 자원이 극도로 제한된 위급 상황에서는 생존율 기대 수치가 높은 환자에게 우선권을 주는 것이 불가피합니다.', age_group: '30대', occupation: '자영업', gender: '남성' },
    { dilemma_id: 3, selected_option: 'B', reason_text: '기계가 인간의 생명 가치와 치료 순위를 수치화하여 결정하는 것은 인권의 근본 가치를 훼손할 수 있습니다.', age_group: '50대', occupation: '교사', gender: '여성' },
  ],
  4: [
    { dilemma_id: 4, selected_option: 'A', reason_text: '강력 범죄 예방과 대중의 실질적 안전이 개인 정보 및 사생활 보호보다 훨씬 시급한 과제입니다.', age_group: '40대', occupation: '자영업', gender: '남성' },
    { dilemma_id: 4, selected_option: 'B', reason_text: '한 번 과도하게 허용된 사생활 감시 시스템은 향후 공권력의 과잉 통제 수단으로 악용될 위험이 크습니다.', age_group: '20대', occupation: '학생', gender: '여성' },
  ],
  5: [
    { dilemma_id: 5, selected_option: 'A', reason_text: '기존 작품의 학습은 빅데이터 정밀 분석의 일부이며 AI 기술 발전을 지나치게 위축시켜선 안 됩니다.', age_group: '30대', occupation: '기타', gender: '남성' },
    { dilemma_id: 5, selected_option: 'B', reason_text: '원작자의 창작 노동과 창의성을 보호하기 위해 사전 동의 및 적절한 수익 배분 보상체계가 정립되어야 합니다.', age_group: '20대', occupation: '학생', gender: '여성' },
  ],
};

// Get current config
export function getSavedSupabaseConfig(): SupabaseConfig {
  const url = localStorage.getItem(STORAGE_KEY_URL) || '';
  const anonKey = localStorage.getItem(STORAGE_KEY_KEY) || '';
  return {
    url,
    anonKey,
    isConnected: !!(url && anonKey && supabaseClient),
  };
}

// Initialize or update Supabase Client
export function initSupabase(url: string, anonKey: string): SupabaseClient | null {
  if (url && anonKey) {
    try {
      supabaseClient = createClient(url, anonKey);
      localStorage.setItem(STORAGE_KEY_URL, url);
      localStorage.setItem(STORAGE_KEY_KEY, anonKey);
      return supabaseClient;
    } catch (err) {
      console.error('Supabase initialization error:', err);
      supabaseClient = null;
    }
  } else {
    supabaseClient = null;
    localStorage.removeItem(STORAGE_KEY_URL);
    localStorage.removeItem(STORAGE_KEY_KEY);
  }
  return null;
}

// Auto init on module load if saved
const savedUrl = localStorage.getItem(STORAGE_KEY_URL) || '';
const savedKey = localStorage.getItem(STORAGE_KEY_KEY) || '';
if (savedUrl && savedKey) {
  try {
    supabaseClient = createClient(savedUrl, savedKey);
  } catch (e) {
    console.warn('Could not auto-connect Supabase:', e);
  }
}

// Fetch dilemmas from Supabase or fallback to defaults
export async function getDilemmas(): Promise<{ dilemmas: Dilemma[]; isFromSupabase: boolean }> {
  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from('dilemmas')
        .select('*')
        .order('order_num', { ascending: true });

      if (!error && data && data.length > 0) {
        return { dilemmas: data as Dilemma[], isFromSupabase: true };
      }
    } catch (err) {
      console.warn('Failed to load dilemmas from Supabase, using default:', err);
    }
  }
  return { dilemmas: DEFAULT_DILEMMAS, isFromSupabase: false };
}

// Submit user response with demographics & choice reason
export async function submitResponse(
  dilemmaId: string | number,
  selectedOption: 'A' | 'B',
  demographics?: Demographics,
  reasonText?: string
): Promise<boolean> {
  const trimmedReason = reasonText?.trim() || undefined;

  const payload: UserResponse = {
    dilemma_id: dilemmaId,
    selected_option: selectedOption,
    gender: demographics?.gender,
    age_group: demographics?.ageGroup,
    occupation: demographics?.occupation,
    reason_text: trimmedReason,
    created_at: new Date().toISOString(),
  };

  // 1. Save to local storage
  const localResponses: UserResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEY_LOCAL_RESPONSES) || '[]');
  localResponses.push(payload);
  localStorage.setItem(STORAGE_KEY_LOCAL_RESPONSES, JSON.stringify(localResponses));

  // 2. Save to Supabase if connected
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('responses')
        .insert([
          {
            dilemma_id: dilemmaId,
            selected_option: selectedOption,
            gender: demographics?.gender,
            age_group: demographics?.ageGroup,
            occupation: demographics?.occupation,
            reason_text: trimmedReason,
          },
        ]);

      if (error) {
        console.error('Error recording response to Supabase:', error);
      } else {
        return true;
      }
    } catch (e) {
      console.error('Supabase insert failed:', e);
    }
  }
  return true;
}

// Fetch recent reasons for a specific dilemma or all dilemmas
export async function getRecentReasons(dilemmaId?: string | number): Promise<DilemmaReason[]> {
  const results: DilemmaReason[] = [];

  // 1. Check Supabase first if connected
  if (supabaseClient) {
    try {
      let query = supabaseClient
        .from('responses')
        .select('dilemma_id, selected_option, reason_text, gender, age_group, occupation, created_at')
        .not('reason_text', 'is', null)
        .neq('reason_text', '')
        .order('created_at', { ascending: false })
        .limit(20);

      if (dilemmaId !== undefined) {
        query = query.eq('dilemma_id', dilemmaId);
      }

      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data as DilemmaReason[];
      }
    } catch (err) {
      console.warn('Failed to fetch reasons from Supabase:', err);
    }
  }

  // 2. Get local responses with reason_text
  const localResponses: UserResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEY_LOCAL_RESPONSES) || '[]');
  localResponses.forEach((res) => {
    if (res.reason_text && res.reason_text.trim().length > 0) {
      if (dilemmaId === undefined || String(res.dilemma_id) === String(dilemmaId)) {
        results.push({
          dilemma_id: res.dilemma_id,
          selected_option: res.selected_option,
          reason_text: res.reason_text,
          gender: res.gender,
          age_group: res.age_group,
          occupation: res.occupation,
          created_at: res.created_at,
        });
      }
    }
  });

  // 3. Fallback sample reasons if results are few
  if (dilemmaId !== undefined) {
    const samples = SAMPLE_REASONS[Number(dilemmaId)] || [];
    return [...results, ...samples].slice(0, 10);
  } else {
    const allSamples = Object.values(SAMPLE_REASONS).flat();
    return [...results, ...allSamples].slice(0, 20);
  }
}

// Aggregated Stats with optional Demographic Filter
export async function getAggregatedStats(
  dilemmasList?: Dilemma[],
  filter?: DemographicFilter
): Promise<Record<string | number, AggregatedStats>> {
  const dilemmas = dilemmasList || DEFAULT_DILEMMAS;
  const statsMap: Record<string | number, AggregatedStats> = {};

  // Seed baseline vote patterns
  const baselineVotes: Record<number, { count_a: number; count_b: number }> = {
    1: { count_a: 42, count_b: 58 },
    2: { count_a: 36, count_b: 64 },
    3: { count_a: 51, count_b: 49 },
    4: { count_a: 48, count_b: 52 },
    5: { count_a: 39, count_b: 61 },
    6: { count_a: 31, count_b: 69 },
    7: { count_a: 55, count_b: 45 },
    8: { count_a: 43, count_b: 57 },
    9: { count_a: 28, count_b: 72 },
    10: { count_a: 24, count_b: 76 },
  };

  // Demographic modifier multiplier to simulate demographic variations in demo mode
  let modifierA = 1.0;
  let modifierB = 1.0;

  if (filter) {
    if (filter.ageGroup === '10대' || filter.occupation === '학생') {
      modifierA *= 1.25; // 10대/학생은 AI 도구/혁신(A)에 상대적 호의적
    } else if (filter.ageGroup === '60대 이상' || filter.occupation === '교사') {
      modifierB *= 1.3;  // 교사/60대는 윤리 규제/인간 주체(B)에 상대적 신중
    }
    if (filter.gender === '여성') {
      modifierB *= 1.15;
    } else if (filter.gender === '남성') {
      modifierA *= 1.1;
    }
  }

  // Initialize baseline
  dilemmas.forEach((d) => {
    const base = baselineVotes[Number(d.id)] || { count_a: 50, count_b: 50 };
    const adjustedA = Math.round(base.count_a * modifierA);
    const adjustedB = Math.round(base.count_b * modifierB);
    const total = adjustedA + adjustedB;

    statsMap[d.id] = {
      dilemma_id: d.id,
      count_a: adjustedA,
      count_b: adjustedB,
      total,
      percent_a: total > 0 ? Math.round((adjustedA / total) * 100) : 50,
      percent_b: total > 0 ? Math.round((adjustedB / total) * 100) : 50,
    };
  });

  // Tally local responses matching filter
  const localResponses: UserResponse[] = JSON.parse(localStorage.getItem(STORAGE_KEY_LOCAL_RESPONSES) || '[]');
  localResponses.forEach((res) => {
    // Check filter match
    const matchGender = !filter || filter.gender === '전체' || res.gender === filter.gender;
    const matchAge = !filter || filter.ageGroup === '전체' || res.age_group === filter.ageGroup;
    const matchOcc = !filter || filter.occupation === '전체' || res.occupation === filter.occupation;

    if (matchGender && matchAge && matchOcc && statsMap[res.dilemma_id]) {
      if (res.selected_option === 'A') statsMap[res.dilemma_id].count_a += 1;
      else if (res.selected_option === 'B') statsMap[res.dilemma_id].count_b += 1;
    }
  });

  // Fetch real counts from Supabase if connected
  if (supabaseClient) {
    try {
      let query = supabaseClient
        .from('responses')
        .select('dilemma_id, selected_option, gender, age_group, occupation');

      if (filter) {
        if (filter.gender && filter.gender !== '전체') {
          query = query.eq('gender', filter.gender);
        }
        if (filter.ageGroup && filter.ageGroup !== '전체') {
          query = query.eq('age_group', filter.ageGroup);
        }
        if (filter.occupation && filter.occupation !== '전체') {
          query = query.eq('occupation', filter.occupation);
        }
      }

      const { data, error } = await query;

      if (!error && data && data.length > 0) {
        const realCounts: Record<string | number, { count_a: number; count_b: number }> = {};
        data.forEach((row) => {
          const did = row.dilemma_id;
          if (!realCounts[did]) realCounts[did] = { count_a: 0, count_b: 0 };
          if (row.selected_option === 'A') realCounts[did].count_a += 1;
          if (row.selected_option === 'B') realCounts[did].count_b += 1;
        });

        Object.keys(realCounts).forEach((did) => {
          if (statsMap[did]) {
            const realA = realCounts[did].count_a;
            const realB = realCounts[did].count_b;
            const total = realA + realB;
            if (total > 0) {
              statsMap[did].count_a = realA;
              statsMap[did].count_b = realB;
              statsMap[did].total = total;
              statsMap[did].percent_a = Math.round((realA / total) * 100);
              statsMap[did].percent_b = Math.round((realB / total) * 100);
            }
          }
        });
      }
    } catch (err) {
      console.warn('Failed to fetch stats from Supabase:', err);
    }
  } else {
    // Recalculate percentages
    Object.keys(statsMap).forEach((did) => {
      const s = statsMap[did];
      s.total = s.count_a + s.count_b;
      if (s.total > 0) {
        s.percent_a = Math.round((s.count_a / s.total) * 100);
        s.percent_b = Math.round((s.count_b / s.total) * 100);
      }
    });
  }

  return statsMap;
}

// Generate DDL & Seed SQL for user to execute in Supabase SQL editor
export function generateSupabaseSQLSchema(): string {
  const seedInserts = DEFAULT_DILEMMAS.map((d) => {
    const esc = (text: string) => text.replace(/'/g, "''");
    return `INSERT INTO dilemmas (id, order_num, title, category, situation_text, option_a_text, option_b_text, option_a_explanation, option_b_explanation)
VALUES (
  ${d.id},
  ${d.order_num},
  '${esc(d.title)}',
  '${esc(d.category)}',
  '${esc(d.situation_text)}',
  '${esc(d.option_a_text)}',
  '${esc(d.option_b_text)}',
  '${esc(d.option_a_explanation)}',
  '${esc(d.option_b_explanation)}'
) ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  situation_text = EXCLUDED.situation_text,
  option_a_text = EXCLUDED.option_a_text,
  option_b_text = EXCLUDED.option_b_text,
  option_a_explanation = EXCLUDED.option_a_explanation,
  option_b_explanation = EXCLUDED.option_b_explanation;`;
  }).join('\n\n');

  return `-- 1) dilemmas 테이블 생성
CREATE TABLE IF NOT EXISTS dilemmas (
  id BIGINT PRIMARY KEY,
  order_num INT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  situation_text TEXT NOT NULL,
  option_a_text TEXT NOT NULL,
  option_b_text TEXT NOT NULL,
  option_a_explanation TEXT NOT NULL,
  option_b_explanation TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2) responses 테이블 생성 (성별, 연령대, 직업 인구통계 및 선택 이유 컬럼 포함)
CREATE TABLE IF NOT EXISTS responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  dilemma_id BIGINT REFERENCES dilemmas(id) ON DELETE CASCADE,
  selected_option VARCHAR(2) NOT NULL, -- 'A' 또는 'B'
  gender VARCHAR(20),                 -- '남성', '여성', '응답 안 함'
  age_group VARCHAR(20),              -- '10대', '20대', '30대', '40대', '50대', '60대 이상'
  occupation VARCHAR(50),             -- '학생', '교사', '일반 직장인', '자영업', '기타'
  reason_text TEXT,                   -- 왜 그렇게 선택했나요? (선택 입력)
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 인구통계 빠른 조회를 위한 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_responses_dilemma_demographics 
ON responses (dilemma_id, gender, age_group, occupation);

-- 3) RLS (Row Level Security) 설정 - 익명 읽기/쓰기 허용
ALTER TABLE dilemmas ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on dilemmas" ON dilemmas FOR SELECT USING (true);
CREATE POLICY "Allow public read on responses" ON responses FOR SELECT USING (true);
CREATE POLICY "Allow public insert on responses" ON responses FOR INSERT WITH CHECK (true);

-- 4) 초기 10개 딜레마 데이터 삽입 (Seed Data)
${seedInserts}
`;
}
