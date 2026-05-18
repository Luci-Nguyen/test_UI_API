import { APIRequestContext } from '@playwright/test';
import { Repo } from '../models/repo.model';

export class GithubClient {
  constructor(private request: APIRequestContext) {}

  async getRepos(
    org: string,
    page: number,
    perPage = 100
  ): Promise<Repo[]> {
    const res = await this.request.get(`/orgs/${org}/repos`, {
      params: {
        page,
        per_page: perPage,
      },
    });

    if (!res.ok()) {
      throw new Error(`Failed: ${res.status()}`);
    }

    return res.json();
  }
}