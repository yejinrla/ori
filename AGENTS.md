# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

# 커밋 메시지 규칙

[Conventional Commits](https://www.conventionalcommits.org/) 형식을 따른다. PR 제목도 같은 형식으로 쓴다.

```
<type>(<scope>): <요약>
```

- **type**: `feat` 새 기능 · `fix` 버그 수정 · `refactor` 동작 변화 없는 코드 개선 · `style` 포맷·스타일 · `docs` 문서 · `test` 테스트 · `perf` 성능 · `build` 빌드·의존성 · `ci` CI 설정 · `chore` 기타 잡일
- **scope**: 선택. 바뀐 영역을 짧게 쓴다 (예: `home`, `duck`).
- **요약**: 한국어로, 마침표 없이 명사형으로 끝낸다 (예: `추가`, `수정`, `교체`).
- 본문이 필요하면 한 줄 띄우고 무엇을, 왜 바꿨는지 쓴다.

예시:

```
feat(home): 오리를 크레용 그림으로 교체
fix(recipe): 빈 재료 목록에서 앱이 멈추는 문제 수정
```
