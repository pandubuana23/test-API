const DEFAULT_BASE_URL = 'https://gorest.co.in/public/v2';

export class GoRestClient {
  constructor({ token, baseUrl = DEFAULT_BASE_URL } = {}) {
    this.token = token;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  async request(path, options = {}) {
    const headers = {
      Accept: 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    if (options.body && !headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers,
    });

    const rawBody = await response.text();
    let body = null;

    if (rawBody) {
      try {
        body = JSON.parse(rawBody);
      } catch {
        body = rawBody;
      }
    }

    if (!response.ok) {
      const details = typeof body === 'string' ? body : JSON.stringify(body);
      throw new Error(`GoREST request failed: ${response.status} ${response.statusText} - ${details}`);
    }

    return { status: response.status, headers: response.headers, body };
  }

  createUser(user) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }

  listUsers({ page = 1, perPage = 10 } = {}) {
    const query = new URLSearchParams({
      page: String(page),
      per_page: String(perPage),
    });
    return this.request(`/users?${query.toString()}`);
  }

  deleteUser(userId) {
    return this.request(`/users/${userId}`, { method: 'DELETE' });
  }
}
