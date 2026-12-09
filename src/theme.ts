// 디자인 토큰 (요리사 오리 · 따뜻한 크림 + 캐러멜)
// 크림 바탕 위에 한 단계 밝은 카드를 올리고, 주요 행동은 캐러멜 갈색, 강조는 꿀색, 체크는 초록으로 쓴다.
// 대비: ink/bg 12.5:1, muted/bg 5.5:1, muted/surface 5.1:1, 흰 글씨/primary 4.8:1

export const colors = {
  bg: '#FBF6EE', // 화면 바탕 (따뜻한 크림)
  webBackdrop: '#EFE6DA',
  card: '#FFFCF8', // 바탕 위에 올라가는 카드
  surface: '#F5ECDF', // 검색창, 배지, 입력칸 같은 옅은 면
  line: '#EBDDC9', // 카드 테두리, 탭바 구분선
  divider: '#F1E7DA', // 리스트 행 구분선
  chipBorder: '#E6D6C0',
  ink: '#3D2B1F', // 본문·제목 (짙은 밤색)
  muted: '#76604C', // 보조 텍스트
  placeholder: '#8A7461',
  checkboxBorder: '#9C8670',
  primary: '#9A6640', // 캐러멜: 주요 버튼, 선택된 칩, 선택된 날짜
  primaryDeep: '#82522F', // 눌림 상태, 옅은 면 위의 캐러멜 글씨
  onPrimary: '#FFFFFF',
  primarySoft: '#F4E4D2',
  honey: '#F2B24C', // 꿀색 강조: 활성 탭 아이콘, 별점, 기록 점
  honeySoft: '#FCEFD6', // 메모·팁 카드, 단계 번호 바탕
  green: '#5F8F3A', // 체크 완료
  star: '#E2A23A',
  danger: '#B5452E',
  sunday: '#B5452E',
  saturday: '#3F6A9E',
  overlay: 'rgba(61, 43, 31, 0.42)',
  shadow: '#7A5535',
} as const;

// 오리·주방 일러스트 색. 선은 한 가지 밤색으로 통일한다.
export const art = {
  outline: '#4E3727',
  duck: '#FFFCF4',
  duckShade: '#EDE3D6',
  bill: '#F6A83C',
  blush: '#F6B7A0',
  wood: '#D9A46F',
  woodDark: '#B97E4C',
  wall: '#FBEBD5',
  // 주방 그림 (Gemini 주방 배경에서 뽑은 색)
  frame: '#FFFAF2', // 창틀, 커튼, 흰 병, 전구
  wallShadow: '#E7C7A2', // 창턱·선반 아래 그림자, 커튼 주름
  woodEdge: '#C98959', // 조리대 앞 모서리, 선반 받침
  woodDeep: '#A06940', // 수납장 걸레받이, 손잡이
  floor: '#EFC99C',
  fridge: '#D1E5EE',
  fridgeSide: '#A8C4CF',
  metal: '#DED8CC', // 뒤집개, 국자
  sky: '#CFE5F0',
  leaf: '#8CB463',
  pot: '#E39B6E',
  lamp: '#F5C766',
  clothLine: '#EFC1AA',
  paper: '#FFF8EC',
  pan: '#5B5552',
  panInner: '#6F6764',
  panRim: '#7E7672',
  steam: '#F2A640',
  bookCover: '#A86F4C',
  bookCoverDark: '#9A6442',
  pageLine: '#E6D3B8',
  heart: '#E4605A',
  mouth: '#C2553C',
  tongue: '#E88A6E',
  sparkle: '#F5C766',
  snore: '#9A6640',
} as const;

export const fonts = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  bold: 'Pretendard-Bold',
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

/** 카드 아래 은은한 그림자 (웹·iOS: shadow*, Android: elevation) */
export const cardShadow = {
  shadowColor: colors.shadow,
  shadowOpacity: 0.08,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
} as const;

// 사진이 없는 레시피는 카테고리별 옅은 색 면 + 그릇 아이콘으로 보여준다.
const photoTints: Record<string, { bg: string; fg: string }> = {
  한식: { bg: '#F6DCC9', fg: '#7A4A36' },
  간식: { bg: '#F6E6C3', fg: '#6E5520' },
  디저트: { bg: '#F6DDE0', fg: '#7A3B4C' },
  다이어트: { bg: '#E1EBD3', fg: '#3F5E33' },
  양식: { bg: '#F0DFCF', fg: '#6B4430' },
  일식: { bg: '#E2E6E8', fg: '#3D4D60' },
  중식: { bg: '#F5D9C6', fg: '#7A3F24' },
  술안주: { bg: '#E8E0EC', fg: '#4F4266' },
};

export function photoTint(category: string) {
  return photoTints[category] ?? { bg: colors.surface, fg: colors.muted };
}

// 하단 탭바에서 safe area를 뺀 높이. 목록의 + 버튼 위치 계산에 쓴다.
export const TAB_BAR_CONTENT_HEIGHT = 60;
