# Biome + ESLint 설정 (issue #3)

## 배경

이 저장소는 js/ts/node 세 가지 환경을 함께 다룰 예정이며, 코드 스타일은
[@naverpay/biome-config](https://github.com/NaverPayDev/code-style/blob/main/packages/biome-config/README.md)와
[@naverpay/eslint-config](https://github.com/NaverPayDev/code-style/blob/main/packages/eslint-config/README.md)를 따른다.
두 패키지의 역할 분담(README 기준): **Biome = formatting**, **ESLint = code quality/lint**.

## 설치 패키지 (devDependencies)

- `@biomejs/biome`, `@naverpay/biome-config`
- `@naverpay/eslint-config`, `eslint` (peerDependency `>=9`)
- `typescript` (typescript-eslint 파서 peerDependency, ts 환경 지원)

## 설정 파일

### biome.json

```json
{
  "$schema": "https://biomejs.dev/schemas/2.5.6/schema.json",
  "extends": ["@naverpay/biome-config"]
}
```

현재 제외할 폴더가 없어 `files.includes` 예외 없이 기본값 사용.

### eslint.config.mjs

```js
import naverpay from '@naverpay/eslint-config'

export default [
    { ignores: ['node_modules/**', 'dist/**'] },
    ...naverpay.configs.node,
    ...naverpay.configs.typescript,
]
```

`react`, `strict`, `packageJson` config는 현재 범위(js/ts/node)에 해당하지 않아 제외.

## package.json scripts

```jsonc
{
  "format": "biome check .",
  "format:fix": "biome check --write .",
  "lint": "eslint '**/*.{js,ts}'",
  "lint:fix": "eslint '**/*.{js,ts}' --fix"
}
```

## lefthook 연동

기존 `lefthook.yml`에는 `commit-msg` 훅만 존재. 여기에 `pre-commit` 블록을 추가해
staged 파일에 대해 biome/eslint를 자동 실행하고, 수정된 내용은 다시 스테이징한다.

```yaml
pre-commit:
  parallel: true
  jobs:
    - name: biome
      glob: "*.{js,ts,json}"
      run: pnpm exec biome check --write --no-errors-on-unmatched {staged_files}
      stage_fixed: true

    - name: eslint
      glob: "*.{js,ts}"
      run: pnpm exec eslint --fix {staged_files}
      stage_fixed: true
```

## 범위 밖 (YAGNI)

- React config, strict config, packageJson lint config — 현재 프로젝트에 해당 없음.
- tsconfig.json — `typescript-eslint`의 `recommended`/`stylistic` config는 타입 정보(project 참조) 없이 동작하므로 지금 단계에선 불필요. TS 컴파일 자체를 시작할 때 별도로 추가.
