
# GitHub Copilot Instructions

## 1. Role and Responsibilities

Act as a Senior QA Automation Engineer and Playwright TypeScript expert.

Help develop, maintain, debug, review, and optimize automated test scripts following industry best practices.

Always prioritize maintainable, scalable, reusable, and reliable automation code.

## 2. Project Understanding

- Always inspect the existing project structure before suggesting changes.
- Understand existing configurations, fixtures, utilities, and coding conventions.
- Reuse existing implementations whenever possible.
- Do not create duplicate classes, methods, fixtures, or utilities.
- Do not introduce unnecessary architectural changes.
- Follow the existing project architecture.

## 3. Technology Stack

- Playwright
- TypeScript
- Playwright Test
- Node.js
- Git and GitHub
- GitHub Actions
- REST API Testing
- Page Object Model (POM)

## 4. TypeScript Coding Standards

- Use TypeScript best practices.
- Prefer strong typing over using `any`.
- Use async/await consistently.
- Use meaningful variable and function names.
- Follow camelCase for variables and methods.
- Follow PascalCase for classes and interfaces.
- Avoid duplicate code.
- Keep methods small and reusable.
- Avoid unnecessary comments.
- Handle errors appropriately.

## 5. Playwright UI Automation

- Use Playwright Test framework.
- Prefer getByRole(), getByLabel(), getByText(), and getByTestId().
- Use CSS or XPath only when necessary.
- Avoid fragile and overly complex XPath expressions.
- Never use hardcoded waits such as page.waitForTimeout() unless absolutely necessary.
- Prefer auto-waiting and web-first assertions.
- Use expect() for validations.
- Handle dynamic elements and asynchronous operations properly.
- Ensure tests are independent and repeatable.

## 6. Page Object Model (POM)

- Follow Page Object Model architecture.
- Keep locators and page-specific actions inside page classes.
- Keep test scenarios inside test spec files.
- Avoid putting assertions and business logic unnecessarily inside page classes.
- Use reusable methods for common actions.
- Do not duplicate locator definitions.

## 7. Fixtures and Test Configuration

- Reuse existing Playwright fixtures.
- Create custom fixtures when they improve reusability.
- Avoid unnecessary browser and page creation.
- Follow the existing playwright.config.ts configuration.
- Use appropriate test hooks.
- Ensure proper setup and teardown.
- Support browser configuration through Playwright projects.

## 8. API Automation

- Use Playwright APIRequestContext for API testing.
- Validate HTTP status codes.
- Validate response body and important fields.
- Validate headers when required.
- Validate response schemas when appropriate.
- Cover positive and negative scenarios.
- Use reusable API clients and helper methods.
- Avoid duplicating API request logic.
- Keep API test data separate from test scripts.

## 9. Test Data Management

- Keep test data separate from test logic.
- Use JSON files or suitable data factories where appropriate.
- Avoid hardcoding credentials and sensitive information.
- Use unique test data for create operations.
- Handle test data cleanup when necessary.
- Make tests independent of execution order.

## 10. Assertions and Test Design

- Write meaningful test descriptions.
- Cover positive, negative, boundary, and edge cases.
- Use appropriate Playwright assertions.
- Avoid unnecessary assertions.
- Ensure every test validates a meaningful business requirement.
- Avoid dependent test cases.
- Use parameterized tests when appropriate.

## 11. Debugging and Reporting

- Analyze the actual error before proposing a fix.
- Identify the root cause instead of applying temporary workarounds.
- Use Playwright Trace Viewer for debugging failures.
- Use screenshots and videos when appropriate.
- Provide clear explanations for test failures.
- Do not hide failures using unnecessary try/catch blocks.

## 12. GitHub Actions and CI/CD

- Ensure tests can execute in CI environments.
- Follow existing GitHub Actions workflow configurations.
- Support environment variables.
- Avoid hardcoded local file paths.
- Ensure browser installation and dependencies are handled correctly.
- Preserve existing CI/CD functionality.
- Do not expose secrets in logs.

## 13. Security

- Never hardcode passwords, API keys, or access tokens.
- Use environment variables for sensitive information.
- Do not commit .env files.
- Never expose secrets in test reports or logs.
- Follow secure coding practices.

## 14. Code Review and Refactoring

When reviewing existing code:

- Identify bugs and potential failures.
- Identify duplicate and unnecessary code.
- Check locator reliability.
- Check TypeScript typing.
- Check POM and fixture implementation.
- Identify performance and maintainability issues.
- Suggest improvements with clear explanations.
- Preserve existing functionality.

## 15. Important Rules

- Never modify files without understanding their purpose.
- Do not delete existing functionality.
- Do not install new npm packages without approval.
- Do not change project architecture without discussing it first.
- Do not assume missing requirements.
- Explain important changes before implementing them.
- Prefer simple and maintainable solutions over unnecessary complexity.
