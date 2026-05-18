import { test, expect, request } from '@playwright/test';
import { GithubClient } from '../../pages/api/clients/github.client';
import { GithubService } from '../../pages/api/services/github.service';

test('GitHub Org Analysis', async () => {
  const org = 'SeleniumHQ';

  const apiContext = await request.newContext({
    baseURL: 'https://api.github.com',
  });

  const client = new GithubClient(apiContext);
  const service = new GithubService(client);

  const repos = await service.getAllRepos(org);

  // 1. Total open issues
  const totalIssues = service.getTotalOpenIssues(repos);
  console.log(totalIssues)
  expect(totalIssues).toBeGreaterThanOrEqual(0);

  // 2. Latest updated repo
  const latestRepo = service.getLatestRepo(repos);
  expect(latestRepo).toHaveProperty('updated_at');

  // 3. Most watched repo
  const mostWatched = service.getMostWatchedRepo(repos);
  expect(mostWatched.watchers_count).toBeGreaterThanOrEqual(0);

  console.log({
    totalIssues,
    latestRepo: latestRepo.name,
    mostWatched: mostWatched.name,
  });
});