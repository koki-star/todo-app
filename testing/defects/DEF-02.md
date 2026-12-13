# DEF-02: npm run build fails because of the test file

Found by: Yisakor Mirany

- **Related review:** static testing, TypeScript check in `npm run build` (see `testing/static-testing.md`)
- **Environment:** macOS, Node.js 22, TypeScript 6, Vite 8
- **Code location:** `tsconfig.app.json`, `"include": ["src"]`

## Steps to reproduce
1. Run `npm install`.
2. Run `npm run build`.

## Expected result
The app builds with no errors.

## Actual result
On the original Week 6 code (commit 306553e), the build stopped with 19 TypeScript errors, all in `src/todoUtils.test.ts`, like:

```
src/todoUtils.test.ts(10,5): error TS2304: Cannot find name 'expect'.
```

`npm test` still passed, so we only saw this when we ran the build.
The app settings include every file in `src`, also the test files, but the app settings do not know Jest words like `describe`, `it` and `expect`.

## Severity and priority
- Severity: High (you cannot build the app)
- Priority: High

## Status
Fixed and retested.

- **Fix:** added `"exclude": ["src/**/*.test.ts"]` to `tsconfig.app.json`, so the app build skips test files. Tests still use `tsconfig.test.json`.
- **Retest:** `npm run build` finished with no errors, and `npm test` still shows 18 passed.
