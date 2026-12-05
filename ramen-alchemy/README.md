# 라면연금술 웹 미리보기

앱인토스 등록 전에 브라우저에서 바로 실행해 보는 정적 빌드입니다.

- 주소: https://hell0wooorld.github.io/bro-office/ramen-alchemy/
- 원본: `work/apps-in-toss-ramen-alchemy/app/` (Vite + React, `base: './'`)
- 이 폴더는 `npx vite build` 결과(`app/dist`)를 그대로 올린 것입니다. 소스를 고친 뒤에는
  `app`에서 `npm run build:web`(= `vite build`) 후 `dist` 내용을 이 폴더에 다시 복사하면 됩니다.
- 앱인토스 `.ait` 빌드(`npm run build` → `ait build`)와는 별개이며, 이 폴더는 그 빌드에 영향을 주지 않습니다.
- 라면 사진 68장은 `ramen/`, 폰트·CSS·JS는 `assets/`에 있습니다. `칼칼닭면`은 제품 사진이 없어 그릇 아이콘으로 표시됩니다.
