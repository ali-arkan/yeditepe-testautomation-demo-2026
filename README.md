# Test Automation Engineering: live demo project

This is the project from the live demo of the "Test Automation Engineering" seminar at
Yeditepe University, Computer Engineering, on 2 December 2026, a guest talk by Ali Arkan.

It is a small Playwright project with tests at three levels: unit, API and UI.

## What is in it

| Path | What it is |
|------|------------|
| `src/grade.ts` | The function under test: `finalGrade` weights the midterm 40% and the final 60%, and rejects a score outside 0-100 |
| `tests/unit/grade.spec.ts` | Two unit tests for `finalGrade`: the expected result and the bad input |
| `tests/api/todos-api.spec.ts` | Two API tests against the public test API `jsonplaceholder.typicode.com`: a 200 response with its body, and a 404 |
| `tests/ui/first-ui-test.spec.ts` | A UI test on `playwright.dev`: click "Get started", then check that the "Installation" heading is visible |
| `test-case.md` | The plain-language test case, in Turkish, given to an AI coding assistant during the live demo |
| `tests/ui/cse492-course.spec.ts` | The reference solution for that test case: two UI tests, tagged `@yeditepe`, that check CSE492 on the university's curriculum page and course page |
| `.github/workflows/playwright.yml` | The GitHub Actions workflow that runs the tests on every push and pull request |

## Running the tests

You need Node.js; the CI workflow uses version 20.

```bash
npm install
npx playwright install chromium
```

Run everything except the university-site tests (5 tests):

```bash
npx playwright test --grep-invert @yeditepe
```

Run only the university-site tests (2 tests):

```bash
npx playwright test --grep @yeditepe
```

The tests tagged `@yeditepe` open the university's public curriculum site, which sits behind
bot protection. They are left out of CI for that reason; run them sparingly. Note that
`npm test` runs all 7 tests, including these two.

Add `--headed` to watch the browser. After a run, `npx playwright show-report` opens the HTML report.

## CI

On every push and pull request the workflow installs the dependencies and Chromium, runs the
tests without the `@yeditepe` ones, and uploads the HTML report as an artifact named
`playwright-report`. The runs are listed under the
[Actions tab](https://github.com/ali-arkan/yeditepe-testautomation-demo-2026/actions).

## Try it yourself

For optional practice, the
[exercise repository](https://github.com/ali-arkan/yeditepe-testautomation-exercise-2026)
is a starter project with one test to complete: verify CSE 344 Software Engineering in the
same curriculum.
