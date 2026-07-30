export type DilemmaCategory =
  | '자율주행 & 안전'
  | '채용 & 공정성'
  | '의료 & 인명'
  | '사생활 & 감시'
  | '저작권 & 창작'
  | '딥페이크 & 가짜뉴스'
  | '교육 & 학업윤리'
  | '감정 & 관계'
  | '알고리즘 & 여론'
  | '국방 & 무기';

export interface Dilemma {
  id: string | number;
  order_num: number;
  title: string;
  category: DilemmaCategory | string;
  situation_text: string;
  option_a_text: string;
  option_b_text: string;
  option_a_explanation: string;
  option_b_explanation: string;
  badge_color?: string;
}

export interface Demographics {
  gender: '남성' | '여성' | '응답 안 함';
  ageGroup: '10대' | '20대' | '30대' | '40대' | '50대' | '60대 이상';
  occupation: '학생' | '교사' | '일반 직장인' | '자영업' | '기타';
}

export interface UserResponse {
  id?: string;
  dilemma_id: string | number;
  selected_option: 'A' | 'B';
  gender?: string;
  age_group?: string;
  occupation?: string;
  reason_text?: string;
  created_at?: string;
}

export interface DilemmaReason {
  id?: string;
  dilemma_id: string | number;
  selected_option: 'A' | 'B';
  reason_text: string;
  gender?: string;
  age_group?: string;
  occupation?: string;
  created_at?: string;
}

export interface DemographicFilter {
  gender: string;      // '전체' | '남성' | '여성' | '응답 안 함'
  ageGroup: string;    // '전체' | '10대' | '20대' | ...
  occupation: string;  // '전체' | '학생' | '교사' | ...
}

export interface AggregatedStats {
  dilemma_id: string | number;
  count_a: number;
  count_b: number;
  total: number;
  percent_a: number;
  percent_b: number;
}

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConnected: boolean;
}

export interface UserEthicsProfile {
  title: string;
  subtitle: string;
  summary: string;
  traits: string[];
  recommendation: string;
  scores: {
    innovation: number; // 기술 혁신 & 실용성
    safety: number;     // 안전 & 규제 신중성
    humanism: number;   // 인간 존엄 & 주체성
    fairness: number;   // 공정성 & 권리 보호
  };
}
