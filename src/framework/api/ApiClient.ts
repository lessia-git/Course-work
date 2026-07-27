import { APIRequestContext, APIResponse } from 'playwright';

export class ApiClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  async get(path: string): Promise<APIResponse> {
    const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`;
    return this.request.get(url, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`;
    return this.request.post(url, {
      data,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
