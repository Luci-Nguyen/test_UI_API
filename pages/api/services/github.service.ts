import { GithubClient } from '../clients/github.client';
import { Repo } from '../models/repo.model';

export class GithubService {
  constructor(private client: GithubClient) {}

  async getAllRepos(org: string): Promise<Repo[]> {
    let page = 1;
    let allRepos: Repo[] = [];
    let hasMoreData = true;
    while (hasMoreData) {
      const repos = await this.client.getRepos(org, page);
      if (repos.length === 0) {
        hasMoreData = false;
      } else {
        allRepos = allRepos.concat(repos);
        page++;
      }
    }
    return allRepos;
  }

  getTotalOpenIssues(repos: Repo[]): number {
    let total = 0;
    for (const repo of repos) {
      total += repo.open_issues_count;
    }
    return total;
  }

  getLatestRepo(repos: Repo[]): Repo {
    let latest = repos[0];
    for (const repo of repos) {
      const currentDate = new Date(repo.updated_at).getTime();
      const latestDate = new Date(latest.updated_at).getTime();
      if (currentDate > latestDate) {
        latest = repo;
      }
    }
    return latest;
  }

  getMostWatchedRepo(repos: Repo[]): Repo {
    let mostWatched = repos[0];
    for (const repo of repos) {
      if (repo.watchers_count > mostWatched.watchers_count) {
        mostWatched = repo;
      }
    }
    return mostWatched;
  }
}