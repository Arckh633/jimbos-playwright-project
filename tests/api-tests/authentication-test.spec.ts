import { test, expect } from '@playwright/test';

const ISSUES_PATH = `/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/issues`;

const adminHeaders = {
  Authorization: `Bearer ${process.env.ADMIN_API_TOKEN}`,
  Accept: 'application/vnd.github+json',
};

const readOnlyHeaders = {
  Authorization: `Bearer ${process.env.READ_ONLY_API_TOKEN}`,
  Accept: 'application/vnd.github+json',
};

test.describe('GitHub API Tests', () => {
  // Issue numbers created during a test, closed again in afterEach.
  // GitHub's API cannot delete issues, so closing is the best we can do.
  const createdIssues: number[] = [];

  // Only track a real issue number, so a failed request doesn't queue up a bad cleanup call.
  const trackIssue = (responseBody: { number?: unknown }): void => {
    if (typeof responseBody.number === 'number') {
      createdIssues.push(responseBody.number);
    }
  };

  test.afterEach(async ({ request }) => {
    for (const issueNumber of createdIssues) {
      await request.patch(`${ISSUES_PATH}/${issueNumber}`, {
        headers: adminHeaders,
        data: { state: 'closed' },
      });
    }
    createdIssues.length = 0;
  });

  // HAPPY PATH - Validating that the API behaves as expected with valid requests and data.

  test.describe('Happy Path', () => {
    test('should return 200 OK for valid token', async ({ request }) => {
      const response = await request.get('/user', { headers: readOnlyHeaders });

      const body = await response.json();

      expect(response.status()).toBe(200);
      expect(body).toHaveProperty('login');
      expect(body.login).toBe('Arckh633');
      expect(typeof body.id).toBe('number');
    });

    test('should create an issue with valid data', async ({ request }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          title: 'Playwright API Test Issue',
          body: 'Created by an automated Playwright API test.',
        },
      });

      const responseBody = await response.json();
      trackIssue(responseBody);

      expect(response.status()).toBe(201);
      expect(responseBody).toHaveProperty('number');
      expect(responseBody.title).toBe('Playwright API Test Issue');
    });
  });

  // AUTHENTICATION - Validating the presence and correctness of the authentication token.

  test.describe('Authentication', () => {
    test('should return 401 Unauthorized for invalid token', async ({ request }) => {
      const response = await request.get('/user', {
        headers: {
          Authorization: 'Bearer invalid-token',
          Accept: 'application/vnd.github+json',
        },
      });

      expect(response.status()).toBe(401);
    });

    test('should return 401 Unauthorized when token is missing', async ({ request }) => {
      const response = await request.get('/user', {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      });

      expect(response.status()).toBe(401);
    });
  });

  // AUTHORISATION — Access control for a valid token, but without the required permissions to perform an action.

  test.describe('Authorisation', () => {
    test('should reject issue creation with a read-only token', async ({ request }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: readOnlyHeaders,
        data: {
          title: 'Playwright Authorisation Test - Read Only Token',
          body: 'This request should never succeed.',
        },
      });

      const responseBody = await response.json();

      // Authenticated, but without write permission on the repository. GitHub answers
      // 404 rather than 403 here: a fine-grained token lacking "Issues: write" is not
      // told the difference between "forbidden" and "does not exist", even though the
      // same token gets 200 from GET /repos/{owner}/{repo} and GET .../issues.
      expect(response.status()).toBe(404);
      expect(responseBody.message).toBe('Not Found');
      expect(responseBody).not.toHaveProperty('number');
    });
  });

  // NEGATIVE - Validating that the API behaves as expected with invalid requests and data.

  test.describe('Negative', () => {
    test('should return 422 when creating an issue without a title', async ({ request }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          invalidField: 'invalidValue',
        },
      });

      const responseBody = await response.json();

      expect(response.status()).toBe(422);
      expect(responseBody).toHaveProperty('message');
    });

    test('should handle unknown fields in the request body', async ({ request }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          title: 'Playwright API Test Issue',
          invalidField: 'invalidValue',
        },
      });

      const responseBody = await response.json();
      trackIssue(responseBody);

      // GitHub currently accepts the request and ignores the unknown field.
      expect(response.status()).toBe(201);
      expect(responseBody).toHaveProperty('number');
      expect(responseBody).not.toHaveProperty('invalidField');
    });
  });

  // BOUNDARY — Validating the API's behavior at the edges of acceptable input values, such as maximum lengths.

  test.describe('Boundary', () => {
    test('should accept issue body just below maximum length (65535 characters)', async ({
      request,
    }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          title: 'Playwright Boundary Test - Body Below Maximum',
          body: 'A'.repeat(65535),
        },
      });

      const responseBody = await response.json();
      trackIssue(responseBody);

      expect(response.status()).toBe(201);
      expect(responseBody).toHaveProperty('number');
    });

    test('should accept issue body at maximum length (65536 characters)', async ({ request }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          title: 'Playwright Boundary Test - Body At Maximum',
          body: 'A'.repeat(65536),
        },
      });

      const responseBody = await response.json();
      trackIssue(responseBody);

      expect(response.status()).toBe(201);
      expect(responseBody).toHaveProperty('number');
    });

    test('should reject issue body exceeding maximum length (65537 characters)', async ({
      request,
    }) => {
      const response = await request.post(ISSUES_PATH, {
        headers: adminHeaders,
        data: {
          title: 'Playwright Boundary Test - Body Over Maximum',
          body: 'A'.repeat(65537),
        },
      });

      const responseBody = await response.json();

      expect(response.status()).toBe(422);
      expect(responseBody).toHaveProperty('message');
    });
  });
});
