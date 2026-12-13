# DEF-01: Two todos can get the same id

Found by: Kokob Haile

- **Related test:** TC-08 in `testing/black-box-testing.md`
- **Environment:** macOS, Node.js 22, Jest 30
- **Code location:** `src/todoUtils.ts`, `createTodo` (old code used `id: Date.now()`)

## Steps to reproduce
1. Call `addTodo` with "Buy milk".
2. Right away, call `addTodo` again with "Walk the dog".
3. Compare the two ids.

## Expected result
Each todo has its own id.

## Actual result
Both todos had the same id (1797153431170). They were made in the same millisecond, and `Date.now()` gave the same number. The number is the time, so it is different on every run, and it depends on timing.
The app uses the id to know which checkbox you clicked, so with the same id, checking one todo would check both.

## Severity and priority
- Severity: Medium (the wrong todo can change)
- Priority: Medium

## Status
Fixed and retested.

- **Fix:** `createTodo` now uses a counter (`nextId++`) so every todo gets the next number.
- **Retest:** TC-08 passes. Yisakor also added a white-box test "gives a different id to each new todo". `npm test` shows 18 passed, 0 failed.
