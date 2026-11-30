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
```

스테이지나 판정을 바꾸면 `test-bot.js`의 클리어율을 바꾸기 전과 비교합니다.
기준(2026-11, 30회): 스테이지 1은 ±80ms 30/30, ±100ms 약 17/30. 스테이지 2는 ±60ms 27/30, ±80ms 약 15/30.

## 코드 구조 메모

- 스테이지 배치는 `SBUILD`(`STAGE1`, `STAGE2` 정의 + `buildStage`)가 차트와 스타일 태그로 만듭니다.
- 곡은 스테이지마다 `SONGS[n]`(`step`, `drum`, `melody`, `voice`, 배경 구간 `bd`, 색 `sky`/`planet`)로 묶여 있고, `useStage(n)`이 전환합니다.
- 설정은 `SET`(localStorage `orbit.settings`), 그래픽 단계는 `GFX`, 소리 버스는 `musicBus`/`voiceBus`/`sfxBus`.
- 기록은 `orbit.stage1`, `orbit.stage2`, 무한 모드는 `orbit.best`, `orbit.plays`.
- 게임 안 글자는 모두 한국어입니다.
