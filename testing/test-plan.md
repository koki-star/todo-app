# Test Plan

By Kokob Haile

## Test objectives
- Check that the todo app adds todos the right way and skips blank ones.
- Check that the "done" count is correct.
- Find real problems in the code and fix the small ones.

## Scope
In scope:
- `src/todoUtils.ts`: `createTodo`, `addTodo`, `countDone`
- `src/App.tsx`: manual code review only
- The build (`npm run build`) and lint (`npm run lint`)

Out of scope:
- Saving todos after a page refresh (the app does not have this)
- Deleting todos (the app does not have this)
- Different browsers and phones

## Test environment and tools
- MacBook (macOS), Node.js 22, npm
- React 19, TypeScript, Vite (runs the app)
- Jest with ts-jest (runs the tests and makes the coverage report)
- ESLint (finds code problems)
- TypeScript compiler (`tsc`, runs in `npm run build`)
- Chrome to open the app at http://localhost:5173

## Test approach
- Static testing: Yisakor reads `App.tsx` and `todoUtils.ts` by hand, then runs ESLint and the build.
- Black-box testing: Kokob uses equivalence partitioning and boundary value analysis. Tests are in `src/todoUtils.blackbox.test.ts`.
- White-box testing: Yisakor writes statement, branch and loop tests in `src/todoUtils.test.ts` and checks coverage.
- Every problem we find gets a defect report. After a fix we run all tests again.

## Risks
- The app is small, so we might miss problems in the UI.
- We are still learning testing, so some test cases may be simple.
- We have little time before the due date (Dec 16).

## Entry and exit criteria
Entry (when we start):
- The app installs with `npm install` and runs with `npm run dev`.
- The existing tests run with `npm test`.

Exit (when we stop):
- All black-box and white-box tests pass.
- Coverage for `todoUtils.ts` is 100%.
- Every defect is fixed and retested, or written down as not fixed.
- `npm run lint` and `npm run build` have no errors.

## Test deliverables
- This test plan
- `testing/static-testing.md`
- `testing/black-box-testing.md`
- `testing/white-box-testing.md` and `testing/coverage-report.txt`
- `testing/defects/DEF-01.md` and `testing/defects/DEF-02.md`
- `testing/ai-prompts.md`
- Slides in `slides/`
- `CONTRIBUTIONS.md`

## AI Transparency
AI was used to create part of this file and to clean up its writing and formatting.
