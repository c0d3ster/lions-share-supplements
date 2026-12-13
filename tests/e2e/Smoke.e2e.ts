import { expect, test } from '@playwright/test'

const PAGES = [
  '/',
  '/blends/drive',
  '/blends/recover',
  '/blends/cognition',
  '/blends/guardian',
  '/research',
  '/research/drive',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
]

test.describe('Site layout at phone width', () => {
  test.use({ viewport: { width: 375, height: 812 } })

  for (const path of PAGES) {
    test(`${path} has the layout and no horizontal scroll`, async ({
      page,
    }) => {
      await page.goto(path)

      await expect(page.getByRole('banner')).toBeVisible()

      const footer = page.getByRole('contentinfo')

      await expect(footer).toContainText(
        'These statements have not been evaluated by the Food and Drug Administration.'
      )
      await expect(footer.getByRole('link', { name: 'Privacy' })).toBeVisible()
      await expect(footer.getByRole('link', { name: 'Terms' })).toBeVisible()
      await expect(footer.getByRole('link', { name: 'Contact' })).toBeVisible()

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      )

      expect(overflow).toBeLessThanOrEqual(0)
    })
  }

  test('mobile menu opens with the waitlist button', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()

    const mobileNav = page.getByRole('navigation', { name: 'Mobile' })

    await expect(
      mobileNav.getByRole('link', { name: 'Join the waitlist' })
    ).toBeVisible()
  })

  test("uses the Lion's Share title", async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle("Lion's Share")
  })
})
