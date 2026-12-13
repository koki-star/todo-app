# Black-Box Testing

By Kokob Haile

Black-box testing means I test only inputs and outputs. I do not look at the code inside.
The tests are automated in `src/todoUtils.blackbox.test.ts`.

## Technique 1: Equivalence partitioning
I split the text you type into groups. Every value in a group should act the same way.

| Group | Example | Valid? | Expected |
|---|---|---|---|
| Empty text | `""` | No | Nothing is added |
| Only spaces | `"   "` | No | Nothing is added |
| Normal text | `"Buy milk"` | Yes | One todo is added |
| Text with spaces around it | `"  Buy milk  "` | Yes | Added as `"Buy milk"` |
| Adding to a list that already has todos | `"Buy milk"` then `"Walk the dog"` | Yes | Two todos, each with its own id |

## Technique 2: Boundary value analysis
I tested the edges.

| Boundary | Value | Expected |
|---|---|---|
| Text length after trim | 0 letters | Not added |
| Text length after trim | 1 letter (`"a"`) | Added |
| Done count | 0 of 2 done | 0 |
| Done count | 3 of 3 done | 3 |

## Test cases

| ID | Technique | Input | Expected | Actual | Pass/Fail |
|---|---|---|---|---|---|
| TC-01 | EP | `""` | List stays empty | List stayed empty | Pass |
| TC-02 | EP | `"   "` | List stays empty | List stayed empty | Pass |
| TC-03 | EP | `"Buy milk"` | 1 todo, text "Buy milk", not done | Same | Pass |
| TC-04 | EP | `"  Buy milk  "` | Text saved as "Buy milk" | Same | Pass |
| TC-05 | BVA | `"a"` | 1 todo with text "a" | Same | Pass |
| TC-06 | BVA | 2 todos, 0 done | 0 | 0 | Pass |
| TC-07 | BVA | 3 todos, 3 done | 3 | 3 | Pass |
| TC-08 | EP | Add "Buy milk" then "Walk the dog" | Ids are different | First run: both ids were the same (1797153431170) | Fail, then Pass after fix |

TC-08 found a real bug. See `testing/defects/DEF-01.md`.

## Results
- First run (Dec 13, 2026): 7 passed, 1 failed (TC-08).
- After the DEF-01 fix: 8 passed, 0 failed.

How to run only these tests:

```bash
npx jest src/todoUtils.blackbox.test.ts
```

## AI Transparency
AI was used to create part of this file and to clean up its writing and formatting.
