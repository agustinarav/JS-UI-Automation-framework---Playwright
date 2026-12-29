### Test Configuration

- Cross-browser testing with Chromium, Firefox, and WebKit.
- Headless execution.
- Parallel test execution with 2 workers.
- Automatic retries: up to 2 retries for failed tests.

### Test Execution and Reports

Run the test suite:

```bash
bunx playwright test
```

The results are displayed in the terminal using the List Reporter.

An HTML report is also generated in the `playwright-report` folder.

To open the HTML report:

```bash
bunx playwright show-report
```

The HTML report provides a visual summary of the test execution, including passed, failed, and skipped tests.

The project aims to practice UI automation, reusable page objects, test organization, assertions, and cross-browser testing.