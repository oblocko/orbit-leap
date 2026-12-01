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
node render-song.js 3 out.wav       # 스테이지 곡을 오프라인으로 뽑기(모든 탭을 제때 누른 소리) + 8박마다 음량
```

스테이지나 판정을 바꾸면 `test-bot.js`의 클리어율을 바꾸기 전과 비교합니다.
기준(2026-11, 30회): 스테이지 1은 ±80ms 30/30, ±100ms 약 17/30. 스테이지 2는 ±60ms 26/30, ±80ms 약 17/30. 스테이지 3은 ±40ms 29/30, ±60ms 약 16/30, ±80ms 약 3/30. 스테이지 4는 ±60ms 29/30, ±80ms 약 10/30(박자가 쉬운 대신 워프 읽기가 어려움). 스테이지 5는 ±60ms 약 13~19/30, ±80ms 약 3~5/30(평소엔 쉽고, 빠른 스윙과 마지막 후렴의 1박 연타·당김음에서만 어려움). 한 스테이지만: `STAGES=5 node test-bot.js 30`.

## 새 스테이지 추가

박자는 기본은 적당히, 어려운 박자(1박 연타, 당김음)는 하이라이트에서만 짧게 넣습니다(DESIGN.md). 빠른 템포에서 1박 연타를 넣으려면 정의에 `minTw`(행성에 머무는 최소 시간, 기본 0.2초)를 낮춥니다.

만들기 전에 곡부터 들어 보려면 초안을 `drafts/stageN/songN.js`(`STAGEN`, `SONGN` 정의)로 두고 `node render-song.js N out.wav ../drafts/stageN/songN.js`로 뽑습니다. 스테이지 4, 5는 이렇게 곡을 먼저 만든 뒤 옮겼습니다. 곡은 실제 노래처럼 구간(인트로·절·후렴·브리지)을 나누고, 멜로디를 탭 음만이 아니라 전부 작곡합니다(스테이지 5의 `PH5`/`MEL5`).

1. `SBUILD` 안에 `STAGE3`처럼 정의를 추가합니다: `name`, `bpm`, `endBeat`, `early`/`late`, `chart`(탭 박자), `styles`(lap/big/small/flip/long/short/side/rev/swing/warp), `world`(메뉴 섬: `art`, `hue`, `sky`).
2. `DEFS` 배열에 넣고, `PLANNED`에 같은 스테이지가 있으면 뺍니다.
3. `SONGS` 배열의 같은 번호 자리에 곡을 추가합니다: `step`(16분음표마다 소리), `drum`(화면 효과와 공유), `melody`, `voice`, `chordAt`, `key`, `bd`(배경 구간), `sections`/`sky`/`planet`(색).
4. 메뉴, 기록, 별, 잠금(앞 스테이지 완주 시 열림), 개발자 패널, 기록 초기화는 자동으로 따라옵니다.
5. `test-bot.js`의 스테이지 목록에 번호를 추가해 클리어율을 확인합니다.

## 곡 다운로드 (스테이지 4부터)

스테이지 4부터는 곡의 밴드 부분을 실시간으로 합성하지 않습니다. 처음 열면 시작 버튼이 "다운로드" 버튼이 되고, 누르면 그 곡을 기기에서 한 번 만들어(`packMake`, OfflineAudioContext, 32kHz 모노) IndexedDB(`orbit-songs`)에 저장합니다. 진행률은 버튼 둘레의 고리로 보이고, 끝나면 다시 "출발" 버튼이 됩니다. 게임 중에는 저장된 소리를 재생하고(`musicStart`의 `mus.packed`), 플레이어의 탭 음·처음 하는 사람 박자 소리·피버 층만 실시간으로 냅니다. 연습 모드(느린 템포)는 실시간 합성입니다. **곡을 고치면 `SONGS[n].ver`를 올립니다.** 그래야 예전에 받은 곡을 다시 만듭니다.

## 처음 하는 사람

스테이지 1을 한 번도 완주하지 않았으면 처음 4번의 탭에 금색 원, 똑·똑 박자 소리, 넉넉한 판정이 붙습니다(`LEARN`). 일찍 누른 탭은 기억했다가 박자에 맞춰 출발합니다.

## 무한 모드 난이도

속도·궤도 감소·행성 크기·소행성 빈도는 `ramp(idx) = 1 - e^(-idx/70)`로 올라가다 평평해집니다(끝없이 어려워지지 않음). 구역은 이름 있는 11개 뒤로 45행성마다 "끝없는 궤도 II, III…"가 이어집니다(`zoneAt`). 개발자 봇(`botThink`)은 1.6초 앞까지 출발 순간을 계획합니다. 기준(20판, 10분): 중앙값 약 310~490 행성.

## 무한 모드 음악

`EM`(E단조 104 BPM, Em-C-G-D 반복)과 `emPlay`가 구역(`G.zone`)에 따라 층을 쌓습니다: 오르골+패드 → 킥·하이햇 → 베이스 → 클랩·16분 하이햇 → 톱니파 스탭 → 어두운 드라이브와 라이저. 층은 마디 첫 박에 들어오고, 새 구역이면 크래시가 납니다.

## 다시 하게 만드는 장치

- **빠른 재도전:** 실패 후 0.6초에 자동 재시작(탭하면 0.12초 뒤 바로). 두 번째 시도부터는 첫 탭 4박 전부터 곡이 시작합니다.
- **피버:** 완벽 12연속(`FEVER_AT`)이면 화면 가장자리가 금빛으로 박동하고 곡에 반짝이는 8분음표 층이 더해집니다. 완벽이 아니면 끝납니다.
- **결정:** 스테이지마다 3개(`gems`: 탭 박자). 그 탭을 ±35ms(`GEM_WIN`) 안에 누르면 얻고, 연습·봇이 아닌 완주 때 저장됩니다(`stats.gems`).
- **혜성:** `SKINS` 14가지(맨 아래 셋: 초신성 → 유성우(완벽 1000) → 은하수(모든 업적)). 별·결정·완주·무한 모드 점수로 열리고, 아래 탭의 "혜성"에서 고릅니다(`orbit.skin`). 새로 열리면 완주·실패 화면에 한 번 알립니다(`orbit.skinsSeen`). 설정은 왼쪽 위 톱니바퀴로 들어갑니다.
- **결과 공유:** 완주 화면의 "결과 공유"가 1080×1350 카드를 그려 공유하거나 저장합니다(`shareCard`).

## 언어 (한국어 / English)

- 화면에 나오는 글자는 모두 `T()`를 거칩니다: 일반 문자열은 `T('한국어')`, 값이 들어가면 `` T`시도 ${n}` ``.
- 영어는 스크립트 맨 위의 `EN` 사전(한국어 → 영어, 템플릿은 `{0}`, `{1}` 자리)에 있습니다. **새 글자를 넣으면 `EN`에도 꼭 추가합니다.** 빠지면 그 글자만 한국어로 남습니다.
- HTML에 적힌 글자와 `aria-label`·`title`·`alt`는 시작할 때 `applyLang()`이 사전으로 바꿉니다.
- 설정 맨 위 Language(한국어 / English)에서 고르면 저장하고 페이지를 다시 불러옵니다(`SET.lang`). 처음에는 브라우저 언어를 따릅니다.
- 스테이지 이름: 첫 공전(First Orbit), 스타리버셜(StarReversal), 그래비슬링(GraviSling), 프리즘워프(PrismWarp), 하이어키(HigherKey). 정의의 `en`에도 적어 둡니다.

## 개발자 모드 기록

- 개발자 패널의 "기록 바꾸기"로 모은 별과 무한 최고 기록을 바꿀 수 있습니다(`devRec`, 개발자 모드가 켜져 있을 때만 적용).
- 실제 기록은 그 아래에서 계속 쌓입니다(`best`, 실제 등급). "되돌리기"는 바꾼 값을 지우고 실제 기록으로 돌아갑니다.
- "기록 바꾸기" 아래 접힌 "혜성 · 착지 효과 잠금"(`renderDevSkins`): 혜성 페이지와 같은 카드를 누르면 열림·잠김이 바뀝니다(`orbit.devSkins`/`orbit.devLands`, 개발자 모드일 때만 적용). 업적과 새 혜성 알림은 실제 조건(`skinOpenReal`/`landOpenReal`)만 셉니다.
- 봇이 한 판도 사람이 한 판과 똑같이 기록됩니다(완주 화면에 "봇 플레이" 배지만 붙음).

## 업적과 착지 효과

- 업적 29개(`ACH`), 7갈래(`ACH_BRANCH`). 기록 탭 맨 위 "업적" 버튼이 마인드맵(`achOpen`, SVG)을 엽니다. 달성은 `achCheck()`가 확인해 `orbit.ach`에 날짜와 함께 저장하고, 게임 중에는 위쪽 알림(`achToast`), 완주 화면에는 배지로 알립니다. 누적 값(완벽, 피버, 역회전·스윙·워프 완벽 등)은 `ACHS.c`.
- 착지 효과 13가지(`LANDS`, 기본 별가루 제외)는 혜성과 짝을 이루고 업적으로 열립니다(`ach`). 혜성 탭 아래에서 고릅니다(`orbit.land`). 그리기는 `drawFx`.
- 오로라 혜성은 실제 오로라처럼 가운데 초록, 위 가장자리 빨강, 아래 가장자리 보라·파랑입니다.

## 푸시 알림 (Firebase)

- `firebase-config.json`(공개 값: apiKey, authDomain, projectId, messagingSenderId, appId, vapidKey)을 채우면 `build.js`가 GitHub 빌드에 알림 기능을 넣습니다(`tools/push-client.js`, `tools/sw-push.js`). 비어 있으면 아무것도 넣지 않습니다. claude.ai 아티팩트에는 들어가지 않습니다.
- 설정 → 기타 → 업데이트 알림: 허락을 받아 토큰을 Firestore `pushTokens/{token}`(lang 포함)에 저장합니다. 보안 규칙은 `firestore.rules`.
- **알림 보내기:** `updates/latest.json`의 `id`와 한국어·영어 문구를 바꿔 main에 올리면 `.github/workflows/notify.yml`이 `tools/notify.js`로 모든 기기에 보냅니다. GitHub 저장소 Secrets의 `FIREBASE_SERVICE_ACCOUNT`(서비스 계정 JSON)가 필요하고, 없으면 조용히 건너뜁니다.
- 문구는 유치하지 않게, 무엇이 새로 생겼는지와 열어 볼 이유를 짧게.

## 플레이어와 순위표 (Firebase, GitHub 빌드만)

- `tools/online-client.js`를 `build.js`가 넣습니다(`window.orbitOnline`). 기기마다 익명 로그인, `players/{uid}`(비공개: 본인·관리자)와 `board/{uid}`(공개: 닉네임·별·무한 최고)를 씁니다. 개발자 패널로 바꾼 값이 아니라 실제 기록만 올립니다(`onlineData`, `onlineSync`).
- 기록 탭 "순위표"(`rankOpen`): 무한 모드·모은 별, 닉네임(`orbit.name`). 설정 → 기타 → 순위표에 올리기(`orbit.board`).
- 개발자 패널 → 플레이어(`devPlayers`): 관리자만 목록·검색·차단·해제. 관리자는 Firestore `admins/{UID}` 문서로 정합니다(콘솔에서 직접). 그 기기의 익명 계정 UID를 넣으면 되고, Google 로그인은 선택(쓰려면 승인된 도메인에 `oblocko.github.io` 추가). 이름 바꾸기는 `players.forced`와 순위표 이름을 바꾸고, 그 기기가 다음 동기화 때 한 번 받아 갑니다(`orbit.nameAck`). 차단은 `blocks/{uid}`를 만들고 그 사람의 순위표 항목을 지우며, 규칙이 이후 기록 쓰기를 막습니다.
- 규칙은 `firestore.rules`(콘솔에 붙여넣기). 콘솔 준비: Authentication에서 익명 켜기.

## 코드 구조 메모

- 점프 방식(기믹이 아닌 것): `long`(화면을 가로지르는 긴 비행), `short`(가까운 행성으로 짧게 톡), `side`(옆으로 꺾어 나감), `big`/`small`(궤도 크기), `flip`(방향 반대). 스윙은 착지 후 1박은 보통 속도라 그 행성에 머무는 시간이 3박쯤은 돼야 두 배 속도가 보입니다. 블랙홀이 너무 느리게 돌면(1.5 rad/s 정도) 두 배가 돼도 휘감기는 느낌이 없으니 정의의 `swingMin`으로 시작 속도를 올립니다.
- 스테이지 배치는 `SBUILD`(`STAGE1`~`STAGE3` 정의 + `buildStage`)가 차트와 스타일 태그로 만듭니다. 기믹: `rev`(역회전, 스테이지 2), `swing`(블랙홀: 1박 뒤 두 배 속도, 스테이지 3), `warp`(워프 게이트, 스테이지 4: 비행 절반에 입구, `warpThrough`로 출구에 같은 어긋남 그대로 옮김. 판정 창 `win`은 `warpBack`으로 계산). 도돌이표(스테이지 5, 정의의 `repeat: {from, to, until}`): `to` 앞 탭의 비행 절반에 도돌이 게이트가 있고, `to`~`until` 탭의 행성은 `from`부터의 행성을 그대로 복사(`copyOf`, 원본은 `hideAt`, 복사본은 `showAt`). 화면 반전·회전은 정의의 `view`와 `stageView()`, 월드 글자는 `uprightText()`로 바로 세워 그림.
- 화면 그리기가 목표 프레임보다 느리면 그 판 동안 해상도를 자동으로 낮춥니다(`DYN`, `adaptResolution`).
- 곡은 스테이지마다 `SONGS[n]`(`step`, `drum`, `melody`, `voice`, 배경 구간 `bd`, 색 `sky`/`planet`)로 묶여 있고, `useStage(n)`이 전환합니다.
- 설정은 `SET`(localStorage `orbit.settings`), 그래픽 단계는 `GFX`, 소리 버스는 `musicBus`/`voiceBus`/`sfxBus`.
- 기록은 `orbit.stage1`~`orbit.stage5`, 무한 모드는 `orbit.best`, `orbit.plays`.
- 게임 안 글자는 모두 한국어입니다.
