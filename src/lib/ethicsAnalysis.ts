import { UserEthicsProfile } from '../types';

export function calculateEthicsProfile(choices: Record<string | number, 'A' | 'B'>): UserEthicsProfile {
  // Option A vs Option B mapping across the 10 dilemmas:
  // 1: A (탑승자 우선) vs B (다수 보행자/공리)
  // 2: A (기술 효율/개선) vs B (차별금지/인간 주체)
  // 3: A (빅데이터 AI 진단) vs B (의사 최종 직관)
  // 4: A (공공안전/치안) vs B (사생활/감시 경계)
  // 5: A (기술혁신/공정이용) vs B (창작자 권리/저작권)
  // 6: A (표현의 자유) vs B (가짜뉴스/진실성 방지)
  // 7: A (AI도 학습도구) vs B (학업윤리/인간 사고력)
  // 8: A (정서적 지원/복지) vs B (현실 인간관계 우선)
  // 9: A (시장/소비자 자율) vs B (알고리즘 공공 규제)
  // 10: A (국방 안보 현실주의) vs B (인간 존엄/무기 전면금지)

  let innovation = 50; // 기술 실용성 & 혁신
  let safety = 50;     // 신중성 & 규제
  let humanism = 50;   // 인간 존엄 & 주체성
  let fairness = 50;   // 공정성 & 권리 보호

  const dilemmaIds = Object.keys(choices);

  dilemmaIds.forEach((idStr) => {
    const id = Number(idStr);
    const choice = choices[idStr];

    if (id === 1) {
      if (choice === 'A') { innovation += 5; safety -= 5; }
      else { safety += 5; humanism += 5; }
    } else if (id === 2) {
      if (choice === 'A') { innovation += 10; fairness -= 5; }
      else { fairness += 10; humanism += 5; }
    } else if (id === 3) {
      if (choice === 'A') { innovation += 10; humanism -= 5; }
      else { humanism += 10; safety += 5; }
    } else if (id === 4) {
      if (choice === 'A') { safety += 10; fairness -= 5; }
      else { humanism += 10; fairness += 5; }
    } else if (id === 5) {
      if (choice === 'A') { innovation += 10; fairness -= 5; }
      else { fairness += 10; humanism += 5; }
    } else if (id === 6) {
      if (choice === 'A') { innovation += 5; safety -= 5; }
      else { safety += 10; fairness += 5; }
    } else if (id === 7) {
      if (choice === 'A') { innovation += 10; humanism -= 5; }
      else { humanism += 10; fairness += 5; }
    } else if (id === 8) {
      if (choice === 'A') { innovation += 10; humanism -= 5; }
      else { humanism += 10; safety += 5; }
    } else if (id === 9) {
      if (choice === 'A') { innovation += 5; safety -= 5; }
      else { safety += 10; fairness += 5; }
    } else if (id === 10) {
      if (choice === 'A') { innovation += 5; humanism -= 10; }
      else { humanism += 10; safety += 5; }
    }
  });

  // Clamp 0 to 100
  const clamp = (val: number) => Math.min(100, Math.max(0, val));
  const scores = {
    innovation: clamp(innovation),
    safety: clamp(safety),
    humanism: clamp(humanism),
    fairness: clamp(fairness),
  };

  // Determine Primary Profile Type
  if (scores.innovation > 65 && scores.innovation >= scores.humanism) {
    return {
      title: '미래지향적 실용 혁신가',
      subtitle: 'Technological Pragmatist & Innovator',
      summary:
        '당신은 AI 기술이 가져올 효율성과 무한한 가능성을 적극적으로 수용하는 경향이 있습니다. 가끔 수반되는 위험이나 한계는 기술 자체의 발전과 알고리즘 보정으로 극복할 수 있다고 믿습니다.',
      traits: [
        '새로운 AI 도구와 기술 도입에 열린 태도를 가집니다.',
        '빅데이터의 통계적 정밀도와 속도를 높게 평가합니다.',
        '과도한 규제보다는 기술 발전 속에서의 문제 해결을 선호합니다.',
      ],
      recommendation:
        '기술의 이면에서 발생할 수 있는 소외계층의 목소리나 예측하지 못한 사회적 상흔에 대해 한 번 더 성찰해보면 균형 있는 윤리관을 완성할 수 있습니다.',
      scores,
    };
  }

  if (scores.humanism > 65 && scores.humanism >= scores.safety) {
    return {
      title: '인간 중심 휴머니스트',
      subtitle: 'Human-Centric Moralist',
      summary:
        '당신은 아무리 뛰어난 AI라도 인간의 고유한 존엄성, 자율성, 직관을 대체할 수 없다고 확신합니다. 중요한 생사 결정을 기계에 위임하는 것에 신중하며 인간의 책임을 중시합니다.',
      traits: [
        '인간의 생명, 양심, 창작 가치를 최우선으로 보호하려 합니다.',
        'AI의 결과를盲信하기보다 판단의 주체로서 인간을 부각합니다.',
        '알고리즘이 인간 고유의 감정이나 유대를 대체하는 것에 신중합니다.',
      ],
      recommendation:
        '인간의 편향성이나 실수를 보완할 수 있는 AI의 데이터 기반 객관성을 일부 수용한다면 더욱 풍부한 판단력을 얻을 수 있습니다.',
      scores,
    };
  }

  if (scores.safety > 60 || scores.fairness > 60) {
    return {
      title: '신중한 위험 관리 가디언',
      subtitle: 'Precautionary Ethical Guardian',
      summary:
        '당신은 AI 가 몰고 올 편향, 사생활 침해, 가짜뉴스 등의 사회적 부작용을 사전에 방지하는 안전망 구축을 가장 중요하게 생각합니다.',
      traits: [
        '개인정보 사생활 및 창작자 저작권 권리를 중요시합니다.',
        '알고리즘의 투명성과 정부/공공의 신중한 가이드라인을 지지합니다.',
        '기술의 남용으로 인한 피해 방지를 기술 속도보다 우선시합니다.',
      ],
      recommendation:
        '안전망을 단단히 구축하면서도, 자율적인 실험과 시도가 위축되지 않도록 적절한 기술적 유연성을 보장해주는 시각이 필요합니다.',
      scores,
    };
  }

  return {
    title: '균형 잡힌 중용의 탐구자',
    subtitle: 'Balanced Ethical Explorer',
    summary:
      '당신은 단 하나의 절대 기준에 치우치지 않고 상황의 맥락에 따라 기술적 이익과 윤리적 위험을 다각도로 고려하는 유연하고 철학적인 사고를 가지고 있습니다.',
    traits: [
      '상황별 맥락을 중시하며 찬반 양쪽의 논리를 깊이 있게 검토합니다.',
      '기술의 이점과 사회적 부작용 사이에서 끊임없이 균형점을 찾습니다.',
      '독단적인 선악 구도를 지양하고 지속 가능한 가이드라인을 추구합니다.',
    ],
    recommendation:
      '다양한 관점을 존중하는 시각은 복잡한 AI 사회에서 훌륭한 리더십이 됩니다. 실제 현실 제도를 설계할 때는 명확한 원칙 하나를 바로 세우는 결단력도 필요할 수 있습니다.',
    scores,
  };
}
