# 토실이 이야기 소스 모음 — tosil-sources_muse

토실이 이야기 만화의 소스가 될 글들을 D-day 10일 단위로 모아둔 사이트.
데일리 페이지의 "토실이 이야기" 카드 아래에 "토실이 이야기 소스 모음" 카드로 링크될 예정.

- 라이브: https://gangdo98.github.io/tosil-sources_muse/ (Pages 켠 뒤)
- 출산 예정일: 2027-04-12 (이 날짜 기준으로 D-day·현재 구간 자동 계산)
- 사용 여부 체크박스는 이 기기에만 저장 (localStorage). Firebase는 쓰지 않음.

## 디자인

기존 가족 사이트와 같은 시스템: 크림 `#FBF6EC` / 종이 `#FFFDF8` / 잉크
`#2C2A24`, 민트 `#2F7F68`, 본문 Pretendard Variable, 제목 Gowun Batang.
비교에서 배운 것 반영: 상단 이동 버튼(← 일상생활 / 🏠 메인), 하단 플로팅 버튼(홈·위로),
푸터 링크, 캐시 버스팅 `?v=`, 파비콘, theme-color, robots noindex, safe-area,
prefers-reduced-motion, `:focus-visible`, `word-break:keep-all`, `--topbar-h` 실측.

## 구성

- 상단 카테고리 칩 14개 (D-130~139 … D-0~9), 가로 스크롤
- 처음 들어오면 오늘의 D-day가 속한 구간이 자동 선택됨 (예: D-129 → D-120~129)
- 카테고리를 누르면 아래로 그 구간 소스 글들이 날짜순으로 쭈루룩 이어짐 (타임라인 달력처럼)
- 각 소스: 날짜 · 출처 뱃지(블로그/인스타그램/마마톡) · 제목 · 내용 · 원문 보기 링크 · 사용 여부 체크박스
- 체크박스를 켜면 카드에 **사용** 뱃지가 뜨고 토스트 "사용으로 표시했어요"가 나옴

## 소스 추가하는 법

`app.js`의 `SOURCES` 배열에 한 덩어리를 추가하면 돼.

```js
{ bucket: "D-120~129", date: "2026-12-04", title: "아빠 목소리에 반응하는 태동",
  content: "아빠가 배에 대고 말 걸면 아기가 발로 통통 차서 대답해요.",
  url: "https://example.com/post", source: "블로그" },
```

- `bucket`: 14개 구간 id 중 하나 (`D-130~139` … `D-0~9`)
- `source`: "블로그" / "인스타그램" / "마마톡" (뱃지 색이 달라짐)
- URL은 실제 글 링크만 쓸 것. 지어낸 링크 금지.

## 배포 순서 (기존 _muse 사이트와 동일)

1. GitHub에서 빈 공개 저장소 `tosil-sources_muse` 만들기
2. 텍스트 파일(index.html, styles.css, app.js, README.md) 올리기
3. Settings → Pages → main / root 켜기
4. https://gangdo98.github.io/tosil-sources_muse/ 확인
5. 데일리 페이지의 "토실이 이야기 소스 모음" 카드 링크는 다른 AI가 메인 저장소에 추가 (Muse는 메인 포털·데일리 저장소를 직접 수정하지 않음)
