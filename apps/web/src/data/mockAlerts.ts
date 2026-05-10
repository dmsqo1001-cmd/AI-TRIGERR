import type { GradeLetter } from "@/lib/grades";

export type MockTriggerAlert = {
  id: string;
  ticker: string;
  priceDisplay: string;
  floatDisplay: string;
  watchReason: string;
  newsHeadline: string;
  newsGrade: GradeLetter;
  secRisk: string;
  secGrade: GradeLetter;
  squeezeGrade: GradeLetter;
  aiOneLiner: string;
  timeLabel: string;
};

export const MOCK_ALERTS: MockTriggerAlert[] = [
  {
    id: "abdc-001",
    ticker: "ABDC",
    priceDisplay: "$1.20",
    floatDisplay: "6.2M",
    watchReason: "저가주 / 저유동주",
    newsHeadline: "FDA 관련 긍정 이벤트",
    newsGrade: "S",
    secRisk: "F-4 확인",
    secGrade: "B",
    squeezeGrade: "A",
    aiOneLiner:
      "강한 호재와 수급 민감도가 확인됩니다. 다만 SEC 리스크가 일부 존재하므로 리스크 확인이 필요합니다.",
    timeLabel: "09:42 ET",
  },
  {
    id: "mrvl-042",
    ticker: "MRVL",
    priceDisplay: "$85.10",
    floatDisplay: "812M",
    watchReason: "가격대별 스크린 / 대형주",
    newsHeadline: "데이터센터 수요 관련 협력 보도",
    newsGrade: "A",
    secRisk: "8-K 실적 부록 점검",
    secGrade: "A",
    squeezeGrade: "B",
    aiOneLiner:
      "헤드라인 강도는 중간 이상으로 유지되는 편입니다. 공시 문서의 세부 조항을 함께 확인하는 것이 좋습니다.",
    timeLabel: "09:51 ET",
  },
  {
    id: "lgln-009",
    ticker: "LGLN",
    priceDisplay: "$4.35",
    floatDisplay: "18.4M",
    watchReason: "IPO 레인",
    newsHeadline: "언더라이터 코멘터리 요약",
    newsGrade: "B",
    secRisk: "S-1 초안 항목 검토",
    secGrade: "B",
    squeezeGrade: "C",
    aiOneLiner:
      "단기 화제성은 제한적입니다. 상장 직후 일정·락업 일정 위주로 흐름을 지켜보는 편이 낫습니다.",
    timeLabel: "10:05 ET",
  },
  {
    id: "smcx-221",
    ticker: "SMCX",
    priceDisplay: "$2.08",
    floatDisplay: "42.1M",
    watchReason: "숏 관심도 상위",
    newsHeadline: "거래량 급증 속 마감 전 변동성 장세",
    newsGrade: "A",
    secRisk: "특이 공시 없음(모의)",
    secGrade: "C",
    squeezeGrade: "A",
    aiOneLiner:
      "변동성 레짐이 높게 유지되고 있습니다. 뉴스·공시를 같이 보며 과열 구간에서의 체결 품질을 점검하세요.",
    timeLabel: "10:18 ET",
  },
];

export function getMockAlert(id: string): MockTriggerAlert | undefined {
  return MOCK_ALERTS.find((a) => a.id === id);
}
