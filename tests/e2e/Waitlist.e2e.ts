import { expect, test } from '@playwright/test'

test.describe('Waitlist', () => {
  test.beforeEach(async ({ page }) => {
    // Intercept the GraphQL API so no rows are written and no emails are sent
    await page.route('/api/graphql', async (route) => {
      const postData = route.request().postDataJSON()

      if (!postData?.query?.includes('JoinWaitlist')) {
        await route.continue()
        return
      }

      const { email, sourcePage } = postData.variables.input
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          data: {
            joinWaitlist: {
              __typename: 'WaitlistSignup',
              id: `signup_${Date.now()}`,
              email,
              createdAt: new Date().toISOString(),
              launchCode: email === 'repeat@example.com' ? null : (sourcePage === '/' ? 'LION-ABCD2345' : 'LION-WRONG000'),
              confirmationSent: true,
            },
          },
        }),
      })
    })
  })

  test('shows the form with a consent checkbox linked to the privacy page', async ({
    page,
  }) => {
    await page.goto('/#waitlist')

    await expect(page.getByLabel('Email', { exact: true })).toBeVisible()
    await expect(page.getByRole('checkbox')).not.toBeChecked()
    await expect(
      page.getByRole('link', { name: 'privacy policy' })
    ).toHaveAttribute('href', '/privacy')
  })

  test('requires consent', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Email', { exact: true }).fill('jane@example.com')
    await page.getByRole('button', { name: 'Join the waitlist' }).click()

    await expect(page.locator('#waitlist-consent-error')).toBeVisible()
  })

  test('shows the launch code after signing up', async ({ page }) => {
    await page.goto('/')

    await page.getByLabel('Email', { exact: true }).fill('jane@example.com')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: 'Join the waitlist' }).click()

    await expect(page.getByText("You're on the list.")).toBeVisible()
    await expect(page.getByText('LION-ABCD2345')).toBeVisible()
  })

  test('sends a repeat visitor to their inbox without showing a code', async ({
    page,
  }) => {
    await page.goto('/')

    await page.getByLabel('Email', { exact: true }).fill('repeat@example.com')
    await page.getByRole('checkbox').check()
    await page.getByRole('button', { name: 'Join the waitlist' }).click()

    await expect(page.getByText("You're on the list.")).toBeVisible()
    await expect(page.getByText(/Check your inbox/)).toBeVisible()
    await expect(page.getByText('LION-ABCD2345')).toBeHidden()
  })
})
