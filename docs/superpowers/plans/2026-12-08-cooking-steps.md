# Cooking Steps Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this small change inline.

**Goal:** 조리 순서를 번호별 입력칸에서 추가·삭제한다.
**Architecture:** ManualRecipeForm.steps를 안정적인 id와 text를 가진 행 배열로 변경한다. 저장 시 텍스트 배열로 변환하며 Recipe 데이터 구조는 유지한다.
**Tech Stack:** Expo 56, React Native, TypeScript.
**Spec:** ../specs/2026-12-08-cooking-steps-design.md

## Global Constraints
- Expo 56 문서를 먼저 읽는다. 의존성 및 저장 구조를 변경하지 않는다.
- 사용자가 현재 프로젝트 변경을 승인했으므로 실행 중인 작업 폴더에서 적용한다.
- 작은 UI 변경에는 별도 테스트 프레임워크를 설치하지 않고 타입 검사, 웹 빌드 및 동작 확인을 사용한다.

## Review Focus
- 빈 레시피도 입력칸 하나를 표시한다.
- 중간 단계 삭제 후 번호와 내용이 유지된다.
- 한 단계 안의 줄바꿈이 저장 후에도 유지된다.
- 빈 단계는 저장 목록에서 제외한다.
- 기존 레시피를 수정하면 원래 배열 순서로 불러온다.

## Task 1: 단계 입력과 저장 연결
- [x] src/data.ts: ManualStepRow와 초기 빈 행을 정의한다.
- [x] app/add/manual.tsx: 기존 단계를 행으로 불러오고 번호, 입력, 삭제 및 추가 버튼을 표시한다. 최소 한 행을 유지한다. 저장 시 trim 및 빈 행 제외만 적용한다.
- [x] src/styles.ts: 기존 색상·글꼴에 맞는 단계 카드와 버튼 스타일을 추가한다.
- [x] npx tsc --noEmit 및 npm run build:web의 종료 코드 0을 확인한다.
- [x] 화면에서 추가, 삭제, 저장, 수정 흐름을 확인하고 diff를 검토한다.


검증 결과: npx tsc --noEmit, npm run build:web 종료 코드 0. 브라우저에서 추가, 삭제 후 번호와 내용 유지, 기존 3단계 불러오기, 한 단계 안 줄바꿈 저장 및 빈 4단계 제외를 확인했다. 코드 리뷰에서 구체적 결함 없음. 테스트 입력은 메모리 상태에만 적용되며 폼을 다시 로드해 초기화했다.
