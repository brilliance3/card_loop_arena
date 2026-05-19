# Card Loop Arena

모바일 세로 화면 기반 덱빌딩 카드 보드게임 MVP.

## 기술 스택

- React 18 + Vite + TypeScript
- Tailwind CSS
- Zustand (상태 관리)
- React Router v6
- Framer Motion (애니메이션)

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 접속:

```
http://localhost:5173
```

## 빌드

```bash
npm run build
npm run preview
```

## 디렉토리 구조

```
src/
├── components/    # UI 컴포넌트
├── data/          # 카드/적/초기 덱 데이터
├── game/          # 게임 로직 (덱, 효과, AI, 보상)
├── pages/         # 라우트 페이지
├── store/         # Zustand 게임 스토어
├── types/         # TypeScript 타입 정의
├── utils/         # 셔플, 저장소 유틸
├── App.tsx
└── main.tsx
```

## 게임 흐름

1. **홈** → Start Game
2. **전투** → 카드 사용 + 턴 종료 + 적 행동
3. **보상** → 카드 3장 중 1장 선택
4. 1~5 스테이지 일반 전투 후 6번째 스테이지에서 보스 전투
5. **결과** → 승리 또는 패배, 점수 저장

## 카드 시스템 요약

- 시작 덱: Strike 5장, Guard 4장, Focus 1장
- 카드 풀: 공격/방어/스킬/파워 19종
- 희귀도: basic / common / rare / epic (보상 확률 70/25/5)
- 효과: damage / block / heal / draw / poison / energyGain / vulnerable / fortify / generate / finisher / exhaust

## 적 시스템

| 스테이지 | 적 | HP | 특징 |
| --- | --- | ---: | --- |
| 1 | Slime | 28 | 기본 |
| 2 | Goblin | 32 | 다단 공격 |
| 3 | Poison Bug | 30 | 독 부여 |
| 4 | Shield Guard | 40 | 방어 |
| 5 | Wraith | 38 | 취약 부여 |
| 6 | Arena Lord (Boss) | 85 | 패턴형 |

## 저장 데이터

`localStorage`에 다음을 저장합니다:

- `cla:highScore` — 최고 점수
- `cla:runs` — 총 플레이 횟수

## Vercel 배포

1. GitHub에 푸시
2. Vercel에서 새 프로젝트 → Framework Preset: **Vite**
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. 추가 환경변수 없음

`vercel.json`에 SPA fallback rewrite가 포함되어 있어 React Router 새로고침이 정상 동작합니다.

## 향후 확장 포인트

- 카드 강화 (전투 중 이벤트로 업그레이드)
- 상점 / 골드
- 유물 (지속 패시브)
- 일일 도전 모드 (시드 기반)
- 비동기 멀티플레이 + Supabase 랭킹
- AI 카드 생성 (Vercel Serverless Function)
