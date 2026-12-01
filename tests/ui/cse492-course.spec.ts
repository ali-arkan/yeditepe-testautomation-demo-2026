import { test, expect } from '@playwright/test';

// Reference solution for the live demo (see test-case.md for the prompt).
//
// How the real site behaves (checked on 1 Dec 2026):
// - The curriculum URL redirects to the ECTS site, akts.yeditepe.edu.tr.
// - The site sits behind Cloudflare bot protection. Opening one page in a
//   fresh browser session works. Moving on to a second page in the same
//   session (clicking the CSE492 row, or a second goto) usually lands on a
//   "Verify you are human" page. So each test below opens exactly one page,
//   and Playwright gives every test its own fresh session.
// - The English course page has an empty weekly schedule. Only the Turkish
//   course page lists the weeks, so week 11 is checked there.

const CURRICULUM_URL =
  'https://mdbf.yeditepe.edu.tr/en/computer-engineering-department/courses';
const CSE492_DETAIL_URL =
  'https://akts.yeditepe.edu.tr/web/Ects/CourseDetail?BID=189&DID=5678&G=1&PID=214&Y=8&Z=Z';

test.describe('Yeditepe CSE 492 @yeditepe', () => {
  test('curriculum lists CSE492 as a 10 ECTS course', async ({ page }) => {
    await page.goto(CURRICULUM_URL);

    const row = page.getByRole('row').filter({ hasText: 'CSE492' });

    await expect(row).toBeVisible();
    await expect(row).toContainText('ENGINEERING PROJECT');
    await expect(row).toContainText('10.00');
  });

  test('course page shows the code, the ECTS and tests in week 11', async ({ page }) => {
    await page.goto(CSE492_DETAIL_URL);

    await expect(page.getByText('CSE492').first()).toBeVisible();
    await expect(page.getByText('10.00').first()).toBeVisible();

    // Weekly plan: the row whose first cell is "11" reads "TESTLER".
    const week11 = page
      .getByRole('row')
      .filter({ has: page.getByRole('cell', { name: '11', exact: true }) });
    await expect(week11).toContainText(/test/i);
  });
});
