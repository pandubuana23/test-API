import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import { GoRestClient } from '../src/gorest-client.js';

const token = process.env.GOREST_TOKEN;
const client = new GoRestClient({ token });
const createdUserIds = [];

function buildUniqueUser() {
  const uniqueValue = `${Date.now()}.${Math.floor(Math.random() * 1_000_000)}`;

  return {
    name: 'Pandu Buana QA Assessment',
    gender: 'male',
    email: `pandu.qa.${uniqueValue}@example.com`,
    status: 'active',
  };
}

after(async () => {
  for (const userId of createdUserIds) {
    try {
      await client.deleteUser(userId);
    } catch (error) {
      console.warn(`Cleanup warning for user ${userId}: ${error.message}`);
    }
  }
});

describe('GoREST Users API', () => {
  it('creates a user and returns an integer id', async () => {
    assert.ok(
      token,
      'GOREST_TOKEN is required. Generate a token at GoREST and set it before running npm test.',
    );

    const requestBody = buildUniqueUser();
    const response = await client.createUser(requestBody);

    assert.equal(response.status, 201);
    assert.equal(typeof response.body, 'object');
    assert.ok(response.body !== null);

    assert.equal(response.body.name, requestBody.name);
    assert.equal(response.body.gender, requestBody.gender);
    assert.equal(response.body.email, requestBody.email);
    assert.equal(response.body.status, requestBody.status);

    assert.equal(typeof response.body.id, 'number');
    assert.ok(Number.isInteger(response.body.id));
    assert.ok(response.body.id > 0);

    createdUserIds.push(response.body.id);
  });

  it('returns a first user whose status is active or inactive', async () => {
    const response = await client.listUsers({ page: 1, perPage: 10 });

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(response.body));
    assert.ok(response.body.length > 0, 'Expected the users endpoint to return at least one entry.');

    const firstUser = response.body[0];
    assert.ok(firstUser && typeof firstUser === 'object');
    assert.ok(
      ['active', 'inactive'].includes(firstUser.status),
      `Unexpected first-user status: ${firstUser.status}`,
    );
  });
});
