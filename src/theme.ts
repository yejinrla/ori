// 디자인 토큰 (시안 A · 은은하게)
// 버터 노랑은 '선택됨/주요 행동'에만 쓰고, 나머지는 잉크·뮤트·소프트 3단계로 정리한다.

export const colors = {
  bg: '#FFFFFF',
  webBackdrop: '#F4F1EA',
  surface: '#F7F4EC', // 검색창, 배지, 입력칸 같은 옅은 면
  line: '#ECE6D8', // 테두리, 탭바 구분선
  divider: '#F0EBE0', // 리스트 행 구분선
  chipBorder: '#E6E0D2',
  ink: '#211E19', // 본문·제목
  muted: '#6B6457', // 보조 텍스트 (흰 배경 대비 4.5:1 이상)
  placeholder: '#7D7667',
  checkboxBorder: '#948B79',
  butter: '#FFD966', // 포인트: 선택된 칩, + 버튼, 체크, 단계 번호
  butterSoft: '#FFF7DC', // 메모 카드
  star: '#C99300',
  danger: '#B3361F',
  sunday: '#C2412D',
  saturday: '#3D6BA8',
  overlay: 'rgba(33, 30, 25, 0.4)',
} as const;

export const fonts = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  bold: 'Pretendard-Bold',
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

// 사진이 없는 레시피는 카테고리별 옅은 색 면 + 그릇 아이콘으로 보여준다.
const photoTints: Record<string, { bg: string; fg: string }> = {
  한식: { bg: '#F7DCCB', fg: '#7A4A36' },
  간식: { bg: '#F4E7C1', fg: '#6E5520' },
  디저트: { bg: '#F6DCE3', fg: '#7A3B4C' },
  다이어트: { bg: '#DDEBD3', fg: '#3F5E33' },
  양식: { bg: '#EFDFD2', fg: '#6B4430' },
  일식: { bg: '#DFE5EC', fg: '#3D4D60' },
  중식: { bg: '#F5D9C9', fg: '#7A3F24' },
  술안주: { bg: '#E7E0F0', fg: '#4F4266' },
};

export function photoTint(category: string) {
  return photoTints[category] ?? { bg: colors.surface, fg: colors.muted };
}

// 하단 탭바에서 safe area를 뺀 높이. 목록의 + 버튼 위치 계산에 쓴다.
export const TAB_BAR_CONTENT_HEIGHT = 58;
