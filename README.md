# Frontend Developer

React, Next.js, TypeScript로 여행 상품을 탐색하는 고객 화면과 프로모션을 제작하고 배포하는 운영 도구를 개발했습니다. 실무에서 다룬 문제를 공개 코드로 설명하기 위해 두 가지 개인 프로젝트를 만들었습니다.

[운영 도구와 제작 자동화](https://portfolio-haseon.vercel.app/?focus=platform) · [여행 상품과 커머스](https://portfolio-haseon.vercel.app/?focus=commerce)

## 배포 로그가 멈춰도 작업은 계속될 수 있습니다

[Relay](https://github.com/starzzangna/relay-deploy-monitor)에서 모의 배포의 작업 결과와 수신 상태를 분리했습니다. 3번보다 4번 로그가 먼저 오면 4번을 보류하고 2번 이후 이력을 다시 조회합니다. 연결이 복구되면 요청을 멈춥니다.

[장애 복구 데모](https://relay-deploy-monitor.starzzangna.chatgpt.site/)에서 **연결 중단**과 **연결 복구**를 차례로 눌러 보세요. [순서 보장 테스트](https://github.com/starzzangna/relay-deploy-monitor/blob/cd2ea5fc24bfb3eaf373743d103db5be9813f948/tests/sequence.test.ts)와 [합성 로그 1만 건의 렌더링 측정](https://github.com/starzzangna/relay-deploy-monitor/blob/cd2ea5fc24bfb3eaf373743d103db5be9813f948/docs/benchmark.json)도 공개했습니다.

**기술 글** · [배포 로그가 1, 2, 4 순서로 왔다면 어디서부터 다시 받아야 할까?](https://starzzangna.github.io/starzzangna/relay/)

## 다음 주에도 같은 프로젝트를 비교할 수 있습니다

[GitTrend Studio](https://github.com/starzzangna/gittrend-studio)는 주간 기록을 버전별로 저장하고 두 주의 버전과 검색 조건, 후보를 URL로 복원합니다. 6주치 전체와 비교해 첫 화면의 압축 전 JSON을 212,079 B에서 49,036 B로 줄였습니다.

[두 후보 비교표](https://starzzangna.github.io/gittrend-studio/?week=2026-12-14&v=691b0aceb439ce17&base=84223509e52c7145&pick=mksglu%2Fcontext-mode%2CRinDig%2Ficm-architect&compare=1)에서 원문 근거를 펼쳐 보세요. [조회 범위와 검증 기록](https://github.com/starzzangna/gittrend-studio/blob/d7efb868569768fb0532a77d6808486f2b065de9/docs/verification.md)에서 무엇을 측정했는지 확인할 수 있습니다.

**기술 글** · [공유한 비교표가 다음 주에도 같으려면 URL에 무엇을 남겨야 할까?](https://starzzangna.github.io/starzzangna/gittrend-studio/)

## 실무에서 맡은 일

- [프로모션 배포 관리자](https://portfolio-haseon.vercel.app/projects/fe/promotion-deployment-platform?focus=platform)에서 백엔드 개발자와 로그 수신 규격을 조율하고 두 브랜드의 검수·승인·게시 화면을 구현했습니다.
- [TideBuilder](https://portfolio-haseon.vercel.app/projects/fe/figma-email-builder?focus=platform)에서 디자이너·마케터와 레이어 규칙을 정하고 이메일 제작을 4단계에서 3단계로 줄였습니다.
- [맞춤여행 견적](https://portfolio-haseon.vercel.app/projects/fe/package-estimate-board?focus=commerce)에서 비회원이 비밀번호로 답변을 조회하고, 작성 중에는 개인정보를 제외한 여행 조건만 복구하도록 구현했습니다.
