# Static Testing

By Yisakor Mirany

Static testing means checking the code without running the app.

## Part 1: Manual review
Files I read by hand: `src/App.tsx` and `src/todoUtils.ts`.

| # | File and line | Finding | Recommended correction | Final status |
|---|---|---|---|---|
| 1 | `todoUtils.ts`, `createTodo` | The id comes from `Date.now()`. Two todos made at the same time can get the same id. | Use a counter for ids. | Fixed (DEF-01) |
| 2 | `App.tsx`, the input box | Pressing Enter does not add a todo. You must click Add. | Put the input and button in a `<form>`. | Not fixed. Small idea for later. |
| 3 | `App.tsx`, the input box | There is no max length, so a very long todo is accepted. | Add `maxLength` to the input. | Not fixed. The app has no length rule yet. |
| 4 | `App.tsx`, the input box | The input only has a placeholder and no label, which is harder for screen readers. | Add `aria-label="New todo"`. | Not fixed. Small idea for later. |

## Part 2: Automated tools

### ESLint (finds code problems)
Command:

```bash
npx eslint .
```

| Run | Result |
|---|---|
| First run, before `npm test` | 0 problems |
| After `npm test` made the `coverage/` folder | 3 warnings, all in `coverage/lcov-report/*.js` ("Unused eslint-disable directive") |
| After the fix | 0 problems |

Finding: ESLint was also checking the coverage report files. Those are made by Jest, not by us.
Correction: in `eslint.config.js` I changed `globalIgnores(['dist'])` to `globalIgnores(['dist', 'coverage'])`.
Final status: Fixed.

### TypeScript check (runs in npm run build)
Command:

```bash
npm run build
```

First run: 19 errors in `src/todoUtils.test.ts` (for example "Cannot find name 'expect'"). This is DEF-02.
Correction: `tsconfig.app.json` now skips test files.
Final status: Fixed. The build finishes with no errors.

### npm audit (checks packages for known security problems)
`npm audit` showed 27 warnings (26 moderate, 1 critical). They come from dev tools like ESLint, not from the app code.
Final status: Not fixed. The fix needs bigger package updates, and the app only runs on our computers.

## Evidence of corrections
- `eslint.config.js`: added `'coverage'` to the ignore list
- `tsconfig.app.json`: added `"exclude": ["src/**/*.test.ts"]`
- `src/todoUtils.ts`: id counter (DEF-01, fixed by Kokob)

## AI Transparency
AI was used to create part of this file and to clean up its writing and formatting.
