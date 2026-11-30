# 궤도 도약 · 작업 안내

## 파일

- `src/game.html` — **원본.** 게임 전체가 이 파일 하나에 들어 있습니다(HTML, CSS, JS). 수정은 항상 여기서 합니다.
  claude.ai 아티팩트로도 이 파일을 그대로 올립니다(아이콘이 data URI로 들어 있음).
- `index.html`, `sw.js` — GitHub Pages용 **빌드 결과.** 직접 고치지 말고 `node tools/build.js`로 다시 만듭니다.
  `sw.js`(오프라인 저장)는 `tools/sw.template.js`에서 만들어지고, 빌드마다 캐시 이름이 바뀝니다.
- `icons/`, `manifest.webmanifest` — 홈 화면 아이콘과 웹 앱 정보
- `DESIGN.md` — 디자인 방향(리듬 기반 액션 플랫포머, 아트, 이펙트, 나인 서클 느낌, 테크/코어 등). 새 화면과 소리는 이 기준을 따릅니다.
- `tools/` — 빌드와 테스트

## 작업 순서

```bash
cd tools && npm install            # 처음 한 번: 테스트가 쓸 three.js
node build.js                      # src/game.html -> index.html
node test-smoke.js                 # 메뉴, 두 스테이지 시작, 설정 화면, 콘솔 오류
node test-bot.js 30                # 봇이 스테이지를 플레이: 완벽 클리어와 오차별 클리어율
node test-endless.js 20 10         # 개발자 봇이 무한 모드를 비행: 도달한 행성 수(느림, 약 3분)
```

스테이지나 판정을 바꾸면 `test-bot.js`의 클리어율을 바꾸기 전과 비교합니다.
기준(2026-11, 30회): 스테이지 1은 ±80ms 30/30, ±100ms 약 17/30. 스테이지 2는 ±60ms 26/30, ±80ms 약 17/30. 스테이지 3은 ±40ms 29/30, ±60ms 약 16/30, ±80ms 약 3/30.

## 새 스테이지 추가

1. `SBUILD` 안에 `STAGE3`처럼 정의를 추가합니다: `name`, `bpm`, `endBeat`, `early`/`late`, `chart`(탭 박자), `styles`(lap/big/small/flip/long/rev/swing), `world`(메뉴 섬: `art`, `hue`, `sky`).
2. `DEFS` 배열에 넣고, `PLANNED`에 같은 스테이지가 있으면 뺍니다.
3. `SONGS` 배열의 같은 번호 자리에 곡을 추가합니다: `step`(16분음표마다 소리), `drum`(화면 효과와 공유), `melody`, `voice`, `chordAt`, `key`, `bd`(배경 구간), `sections`/`sky`/`planet`(색).
4. 메뉴, 기록, 별, 잠금(앞 스테이지 완주 시 열림), 개발자 패널, 기록 초기화는 자동으로 따라옵니다.
5. `test-bot.js`의 스테이지 목록에 번호를 추가해 클리어율을 확인합니다.

## 처음 하는 사람

스테이지 1을 한 번도 완주하지 않았으면 처음 4번의 탭에 금색 원, 똑·똑 박자 소리, 넉넉한 판정이 붙습니다(`LEARN`). 일찍 누른 탭은 기억했다가 박자에 맞춰 출발합니다.

## 무한 모드 난이도

속도·궤도 감소·행성 크기·소행성 빈도는 `ramp(idx) = 1 - e^(-idx/70)`로 올라가다 평평해집니다(끝없이 어려워지지 않음). 구역은 이름 있는 11개 뒤로 45행성마다 "끝없는 궤도 II, III…"가 이어집니다(`zoneAt`). 개발자 봇(`botThink`)은 1.6초 앞까지 출발 순간을 계획합니다. 기준(20판, 10분): 중앙값 약 310~490 행성.

## 무한 모드 음악

`EM`(E단조 104 BPM, Em-C-G-D 반복)과 `emPlay`가 구역(`G.zone`)에 따라 층을 쌓습니다: 오르골+패드 → 킥·하이햇 → 베이스 → 클랩·16분 하이햇 → 톱니파 스탭 → 어두운 드라이브와 라이저. 층은 마디 첫 박에 들어오고, 새 구역이면 크래시가 납니다.

## 코드 구조 메모

- 스테이지 배치는 `SBUILD`(`STAGE1`~`STAGE3` 정의 + `buildStage`)가 차트와 스타일 태그로 만듭니다. 기믹: `rev`(역회전, 스테이지 2), `swing`(블랙홀: 1박 뒤 두 배 속도, 스테이지 3).
- 화면 그리기가 목표 프레임보다 느리면 그 판 동안 해상도를 자동으로 낮춥니다(`DYN`, `adaptResolution`).
- 곡은 스테이지마다 `SONGS[n]`(`step`, `drum`, `melody`, `voice`, 배경 구간 `bd`, 색 `sky`/`planet`)로 묶여 있고, `useStage(n)`이 전환합니다.
- 설정은 `SET`(localStorage `orbit.settings`), 그래픽 단계는 `GFX`, 소리 버스는 `musicBus`/`voiceBus`/`sfxBus`.
- 기록은 `orbit.stage1`, `orbit.stage2`, 무한 모드는 `orbit.best`, `orbit.plays`.
- 게임 안 글자는 모두 한국어입니다.
