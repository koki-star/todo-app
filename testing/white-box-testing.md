# White-Box Testing

By Yisakor Mirany

White-box testing means we read the code and write tests for each path inside it.
The tests are in `src/todoUtils.test.ts`. Kokob wrote the first 6 tests in Week 6. I added 4 more for the final.

## Code we tested: `src/todoUtils.ts`
- `createTodo`: no if, so one call runs every line.
- `addTodo`: one if with two sides (blank text or real text).
- `countDone`: a for loop with an if inside.

## Test cases

| # | Type | Test | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|
| WB-01 | Statement | createTodo with "Buy milk" | text "Buy milk", done false, id is a number | Same | Pass |
| WB-02 | Branch (true) | addTodo with "   " | list stays empty | Same | Pass |
| WB-03 | Branch (false) | addTodo with "Buy milk" | 1 todo | Same | Pass |
| WB-04 | Loop, 0 times | countDone with empty list | 0 | 0 | Pass |
| WB-05 | Loop, 1 time | countDone with 1 done todo | 1 | 1 | Pass |
| WB-06 | Loop, many times | 3 todos, 2 done | 2 | 2 | Pass |
| WB-07 | Statement (new) | createTodo two times | ids are different | Same | Pass |
| WB-08 | Branch true (new) | addTodo with "" on a list of 1 | gives back the same list | Same | Pass |
| WB-09 | Branch false (new) | addTodo with "Buy milk" on an empty list | original list still empty, result has 1 | Same | Pass |
| WB-10 | Loop, if always false (new) | 2 todos, 0 done | 0 | 0 | Pass |

WB-07 is also the retest for DEF-01.

## Results
Command:

```bash
npx jest src/todoUtils.test.ts --verbose
```

Result: 10 passed, 0 failed.

## Coverage
Command:

```bash
npm test
```

This runs all tests (black-box and white-box) with coverage. Result: 18 passed, 0 failed.

| File | Statements | Branches | Functions | Lines |
|---|---|---|---|---|
| todoUtils.ts | 100% | 100% | 100% | 100% |

The full text report is in `testing/coverage-report.txt`. The HTML report is made in `coverage/` when you run `npm test` (we do not upload that folder).

Note: `App.tsx` is not in the coverage report because our tests only import `todoUtils.ts`. We checked `App.tsx` with a manual review instead.

## AI Transparency
AI was used to create part of this file and to clean up its writing and formatting.
