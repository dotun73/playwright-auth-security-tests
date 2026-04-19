# Playwright Authentication & Security Test Suite (TypeScript)

This project is a focused **authentication and security testing suite** built using **Playwright** and **TypeScript**.

It validates core login functionality, negative scenarios, and basic access control behavior for a web application.

---

## Tech Stack

- Playwright Test
- TypeScript
- Node.js

---

## Project Structure
- pages/ # Page Object Model (Login page)
- tests/ # Authentication and security test cases
- data/ # Test users and credentials

---

## Features

### Authentication Testing
- Valid user login
- Invalid login attempts
- Locked user validation

### Negative Testing
- Incorrect credentials handling
- Error message validation

### Access Control Testing
- Prevent unauthorized access to protected pages
- Redirect validation for unauthenticated users

### Session Testing
- Session persistence after page reload

---

## Test Coverage

This project includes:

- Successful login with valid credentials
- Failed login with invalid credentials
- Locked-out user login attempt
- Unauthorized access to protected routes
- Session persistence validation

---

## Design Patterns Used

### Page Object Model (POM)
Encapsulates login page actions and assertions to improve:
- Maintainability
- Reusability
- Readability

---

## How to Run This Project

### 1. Install dependencies
npm install
### 2. Install browsers (Chromium + Firefox)
npx playwright install chromium firefox
### 3. Run tests
npx playwright test
### 4. View test report
npx playwright show-report

---

# Test Application 

This project uses: https://www.saucedemo.com/

---

# Author

Built by Dotun Akinlabi
QA Engineer | Automation Tester

---

# Notes
- This project focuses specifically on authentication and security-related test scenarios
- Designed as part of a QA automation portfolio to demonstrate real-world testing strategies
