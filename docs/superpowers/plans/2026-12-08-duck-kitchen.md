# Duck Kitchen Home Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans for inline execution.

**Goal:** 오리 주방 홈, 개수를 표시하는 레시피 북, 팁과 레시피 편지함을 만든다.
**Architecture:** 기존 목록을 /recipes로 이동한다. 홈은 생성 이미지와 실제 버튼을 조합한다. 편지는 src/mail.ts 데이터와 /mailbox 화면으로 분리하고 기존 RecipeProvider로 레시피를 추가한다.
**Tech Stack:** Expo 56, React Native, expo-router, react-native-svg, generated PNG.
**Spec:** ../specs/2026-12-08-duck-kitchen-design.md

## Global Constraints
- 기존 미커밋 변경을 유지하고 의존성은 추가하지 않는다.
- 실제 사용자 공유는 후속 작업으로 남긴다. 서버 연결을 꾸며내지 않는다.
- 생성 이미지를 assets에 저장하고 출처 프롬프트를 기록한다.

## Review Focus
- 책의 숫자는 전체 레시피 수를 실시간으로 반영한다.
- 편지 레시피를 두 번 담아도 중복하지 않는다.
- 편지의 줄바꿈과 조리 단계, 인분을 그대로 표시한다.
- 작은 화면에서 책·편지함·목록·추가 버튼을 터치할 수 있다.
- 기존 검색, 필터, 즐겨찾기, 추가·수정, 캘린더 이동을 유지한다.

## Tasks
- [x] 기존 목록을 /recipes로 옮기고 홈 책에서 연결한다.
- [x] 홈에 주방 이미지, 책 개수, 편지함 버튼과 요리 시작 동선을 만든다.
- [x] 준비된 편지 및 레시피 상세와 담기 동작을 구현한다.
- [x] 첫 탭 이름과 아이콘을 홈으로 바꾼다.
- [x] 타입 검사, 웹 빌드, 코드 리뷰 및 브라우저 흐름을 확인한다.


검증: 타입 검사 종료 코드 0. 웹 빌드 성공. 브라우저에서 홈 그림과 버튼 표시, 편지 열기, 레시피 담기, 책 개수 3→4 갱신, 목록의 새 레시피, 토마토 검색과 한식 필터를 확인했다. 코드 리뷰가 지적한 작은 화면의 말풍선 겹침은 말풍선을 그림 아래로 이동해 해결했다. ImageBackground 이미지 높이를 100%로 명시해 웹 이미지 넘침을 해결했다. 실제 사용자 송수신과 영구 저장은 이번 변경에 없다.
