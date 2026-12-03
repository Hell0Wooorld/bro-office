# Bro Office · 브로 오피스

나만의 AI 비서실 '브로 오피스' **실시간 트래커**입니다.
앱 심사(앱인토스·미리캔버스 디자인허브)와 수익형 블로그·스레드, 수익화 채널, 리워드와 자동 루틴까지 한 화면에 모았습니다.

- `index.html` — 화면 (벤토 그리드 · 상태 필 배지 · 탭 필터 / 모바일 우선, 최대 480px)
- `data.json` — 표시 데이터 (이 파일만 갱신하면 화면이 바뀝니다)
- `manifest.json` — 홈 화면 추가(PWA) 설정
- `sw.js` — 서비스 워커 (`data.json`은 network-only, 화면은 network-first)
- `assets/` — 히어로 일러스트와 앱 아이콘

## 🔄 업데이트 버튼

헤더 오른쪽 `🔄 업데이트` 버튼을 누르면 `data.json?t=<timestamp>`를 `cache: 'no-store'`로
다시 받아 화면 전체를 즉시 다시 그리고, 버튼이 잠깐 돌아가며 `방금 업데이트됨 · HH:MM:SS`를
표시합니다. 앱/탭으로 돌아올 때(`visibilitychange`)도 15초 스로틀을 두고 조용히 한 번 확인하고,
내용이 바뀌었을 때만 다시 그립니다. 배포 직후 새 내용이 안 보이면 버튼을 한 번 눌러 주세요.

## data.json 구조

```jsonc
{
  "meta":    { "live_date": "2026.12.01", "updated": "2026.12.01 21:30" },
  "hero":    { "image": "assets/bro-office-hero.jpg", "bubble": "..." },
  "kpis":    [ { "label": "...", "value": "8", "unit": "편", "sub": "...", "tone": "mint" } ],
  "filters": [ { "id": "all", "label": "전체" }, { "id": "app", "label": "앱·디자인" } ],
  "cards":   [ { "kind": "tracker | posts | count | money | statuses | routines", "...": "..." } ],
  "footer":  { "note": "...", "stamp": "..." }
}
```

- `tone`: `lilac` · `mint` · `peach` · `sky` · `violet` (카드 색)
- `tag`: 필터 탭과 연결되는 값 (`app` · `blog` · `reward`)
- `span: "wide"`: 한 줄 전체를 쓰는 카드
- 카드 종류
  - `tracker` — 상태 필 + 큰 값 + 사실 3개 + 단계 표시(선택) + 기능 칩
  - `posts` — 채널별 누적·오늘 편수와 최신 글 링크
  - `count` — 큰 숫자 하나 (단위·사실·링크)
  - `money` — 잔액과 증가분
  - `statuses` — 서비스별 상태 필 목록 (`ok` · `wait` · `auto`)
  - `routines` — 시간별 자동 루틴 타임라인

공개 페이지이므로 개인정보(연락처·주소·이메일·계정·결제 정보)는 담지 않고, 공개된 글 링크와 작업 현황만 표시합니다.
