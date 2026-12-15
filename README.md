# Todo App Testing

This is our AD361 final project. We tested a small todo app that Kokob built in Week 6.

Team: Kokob Haile and Yisakor Mirany

## About the app
You type a todo, click Add, and check it off when it is done. The app shows how many todos are done.

Built with React, TypeScript and Vite. Tests use Jest. Lint uses ESLint.

## What we tested
- Adding todos (blank text, spaces, normal text)
- Todo IDs
- The "done" count
- The build and lint

## Run the app

Install dependencies and start the development server.

```bash
npm install
npm run dev
```

Open the URL Vite prints in the terminal (usually http://localhost:5173).

## Run checks

In a separate terminal, run the tests with coverage, lint the code, and build the app.

```bash
npm test
npm run lint
npm run build
```

## Preview the production build

After `npm run build` succeeds, run `npm run preview` and open the local URL printed in the terminal. Run the build again after editing the source to see your changes in the preview.

## Project files
- [testing/test-plan.md](testing/test-plan.md)
- [testing/static-testing.md](testing/static-testing.md)
- [testing/black-box-testing.md](testing/black-box-testing.md)
- [testing/white-box-testing.md](testing/white-box-testing.md)
- [testing/coverage-report.txt](testing/coverage-report.txt)
- [testing/defects/](testing/defects/)
- [testing/ai-prompts.md](testing/ai-prompts.md)
- [slides/ad361-final-slides.pdf](slides/ad361-final-slides.pdf)
- [CONTRIBUTIONS.md](CONTRIBUTIONS.md)

## AI Transparency
AI was used to create part of this file and to clean up its writing and formatting.
