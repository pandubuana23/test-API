# GoREST API Automation - QA Engineer Assessment

## Overview

This project contains executable API tests for the two scenarios provided in the QA Engineer assessment:

1. Create a new user and verify that the returned `id` is an integer.
2. Retrieve the first page of users and verify that the first user's `status` is either `active` or `inactive`.

The implementation uses the Node.js built-in test runner and the built-in Fetch API. No third-party test package is required.

## Prerequisites

- Node.js 20 or later
- A valid GoREST access token for write operations

Do not commit or share a real access token.

## Project structure

```text
.
|-- package.json
|-- README.md
|-- .env.example
|-- src/
|   `-- gorest-client.js
`-- tests/
    `-- users.api.test.js
```

## How to run

### macOS or Linux

```bash
GOREST_TOKEN="your_token_here" npm test
```

### Windows PowerShell

```powershell
$env:GOREST_TOKEN="your_token_here"
npm test
```

### Windows Command Prompt

```cmd
set GOREST_TOKEN=your_token_here
npm test
```

## Expected result

Both tests should pass:

- The POST request returns `201 Created`, echoes the submitted values, and returns a positive integer `id`.
- The GET request returns `200 OK`, a non-empty array, and a first-entry status of `active` or `inactive`.

The created user is deleted after the test run. Cleanup is attempted even when a later assertion fails.

## Implementation notes

- The access token is read from `GOREST_TOKEN`; it is never hard-coded.
- The test email includes a timestamp and random suffix to avoid duplicate-email conflicts.
- API failures include the HTTP status and response body in the error message.
- The client layer is separated from the test layer to keep request handling reusable and assertions easy to read.
