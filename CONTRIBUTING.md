# 기술 글 발행 방법

원고는 `posts/`에서 수정합니다. 글의 제목은 첫 줄에, 소제목은 두 번째 수준의 제목으로 작성합니다. 목록 소개와 도식은 `build.mjs`, 공통 스타일은 `docs/style.css`에 있습니다.

Node.js 24에서 저장소 루트를 기준으로 아래 명령을 실행합니다.

```sh
npm install --no-save --package-lock=false --ignore-scripts marked@17.0.5
node build.mjs
```

`docs/index.html`과 두 글의 HTML을 확인하고 원고와 생성 결과를 함께 커밋합니다. GitHub Pages가 main의 docs 폴더를 게시합니다. 외부 실행 환경이나 환경 변수 없이 글을 읽을 수 있도록 HTML을 미리 생성합니다. Markdown은 직접 검토한 공개 원고만 사용합니다.
