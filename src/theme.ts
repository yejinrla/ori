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

// 홈의 작은 SVG 그림(레시피 북·편지·요리사 모자) 색. 오리와 주방은 그림 파일(assets)을 쓴다.
export const art = {
  outline: '#4E3727',
  woodDark: '#B97E4C',
  lamp: '#F5C766',
  clothLine: '#EFC1AA',
  paper: '#FFF8EC',
} as const;

// 제목·버튼·강조 라벨은 동글동글한 주아(display), 나머지 글은 부드럽게 읽히는 고운돋움(body).
// 둘 다 굵기가 하나뿐이라 fontWeight를 주지 않는다(웹에서 가짜 굵게가 된다).
// 웹 첫 로딩을 가볍게 하려고 둘 다 구글 폰트 원본(OFL)에서 영문·기호와 KS X 1001 한글 2,350자 위주로 줄였다
// (주아는 원래 그 범위만 있고 힌팅만 뺐다). 그 밖의 드문 글자(예: 똠)는 기기 기본 글꼴로 보인다.
export const fonts = {
  display: 'Jua-Regular',
  body: 'GowunDodum-Regular',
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
