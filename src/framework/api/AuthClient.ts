import { APIResponse } from 'playwright';
import { ApiClient } from './ApiClient';

export class AuthClient {
  constructor(private readonly apiClient: ApiClient) {}

  async login(username: string, password: string): Promise<APIResponse> {
    return this.apiClient.post('/api/react/authenticate/login', {
      Username: username,
      Password: password,
    });
  }

  async logout(): Promise<APIResponse> {
    return this.apiClient.get('/api/react/authenticate/logout');
  }
}

export function getTestCredentials(): { email: string; password: string } | null {
  const email = process.env.FOP_EMAIL;
  const password = process.env.FOP_PASSWORD;

  if (
    !email ||
    !password ||
    password === 'replace-me' ||
    password === 'your-password' ||
    email === 'your@email.com'
  ) {
    return null;
  }

  return { email, password };
}
