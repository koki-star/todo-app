# AI-Assisted Testing

We used AI 3 times as a helper. We checked every answer ourselves and ran every test.

## Prompt 1: Black-box test design (Kokob)

**Complete prompt:**
> I am testing a small React and TypeScript todo app for a class. The function addTodo(todos, text) trims the text and adds a new todo only if the trimmed text is not empty. The function countDone(todos) counts the todos where done is true. Using equivalence partitioning and boundary value analysis, list the input groups and boundary values for these two functions. Then suggest 6 to 8 black-box test cases in a table with input and expected result. Only use inputs and outputs, not the code inside.

- **Testing activity:** black-box test design
- **Context given:** what the two functions do, and the two techniques we had to use
- **How we used it:** we used the groups and the table as a starting point for `testing/black-box-testing.md`.
- **Accepted:** the groups empty, only spaces, normal text and text with spaces around it. The 1 letter boundary.
- **Revised:** it had a group "add to a list that already has items". We changed it to check that the two ids are different (TC-08). That test found DEF-01.
- **Rejected:** a max length test (100 and 101 letters). The app has no length rule, so there is no right answer to test. We wrote it as a review finding instead.

## Prompt 2: Understanding the build error (Yisakor)

**Complete prompt:**
> In our React + TypeScript + Vite todo app, npm test passes with Jest, but npm run build fails with 19 errors like "src/todoUtils.test.ts(10,5): error TS2304: Cannot find name 'expect'." tsconfig.app.json has "include": ["src"] and "types": ["vite/client"]. The tests use jest.config.cjs with ts-jest and a separate tsconfig.test.json that has "types": ["jest", "node"]. Explain in simple words why this happens and give the smallest fix that does not change the app code or the tests.

- **Testing activity:** static testing (TypeScript check) and the DEF-02 report
- **Context given:** the error, both tsconfig files and how Jest is set up
- **How we used it:** it explained that the app build also checks the test files. We used that in DEF-02.
- **Accepted:** add `"exclude": ["src/**/*.test.ts"]` to `tsconfig.app.json`.
- **Rejected:** adding `"jest"` to the types in `tsconfig.app.json`. That would let Jest words show up in app code with no error.

## Prompt 3: More white-box tests (Yisakor)

**Complete prompt:**
> Here is our src/todoUtils.ts file (we pasted the code). Our Jest file already tests createTodo once, addTodo with blank and normal text, and countDone with 0, 1 and 3 todos. Write 3 or 4 more short Jest tests that cover cases we miss: addTodo giving back the same array for blank text, addTodo not changing the original array, countDone when the loop runs but no todo is done, and a check that two todos from createTodo get different ids. Use the same describe and it style as our file and keep it simple for beginners.

- **Testing activity:** white-box testing (statement, branch, loop)
- **Context given:** the code file and the list of tests we already had
- **How we used it:** we added 4 tests to `src/todoUtils.test.ts` (WB-07 to WB-10) and ran them.
- **Accepted:** the 4 test ideas.
- **Revised:** we renamed the tests to say which branch or loop case they cover, and used our usual "Buy milk" data.
- **Rejected:** nothing. All 4 tests made sense after we read them, so we only changed the names and data.
