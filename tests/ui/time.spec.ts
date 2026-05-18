import { test } from '@playwright/test';
import { TimePage } from '../../pages/ui/TimePage';

test.describe('time.is website', () => {

  test('Verify city time page', async ({ page }) => {

    const timePage = new TimePage(page);

    await timePage.goto();

    await timePage.searchCity('Los Angeles');

    await timePage.verifyCityDisplayed('Los Angeles');

    await timePage.verifyCurrentDateDisplayed();

    await timePage.verifyClockFormat();

    await timePage.verifyClockUpdating();
  });

});