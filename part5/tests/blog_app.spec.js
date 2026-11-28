import { test, expect } from '@playwright/test'

const loginWith = async (page, username, password) => {
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, { title, author, url }) => {
  await page.getByRole('button', { name: 'create new blog' }).click()
  await page.getByPlaceholder('title').fill(title)
  await page.getByPlaceholder('author').fill(author)
  await page.getByPlaceholder('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
}

const newBlog = {
  title: 'End to end testing with Playwright',
  author: 'Playwright Author',
  url: 'https://playwright.dev/',
}

test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await page.goto('/')
  })

  test('5.17: front page shows the login form', async ({ page }) => {
    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  test.describe('Login', () => {
    test('5.17: fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'wrong')

      const error = page.locator('.notification.error')
      await expect(error).toContainText('invalid username or password')
      await expect(error).toHaveCSS('color', 'rgb(255, 0, 0)')
      await expect(page.getByText('Test User (testuser) logged in')).not.toBeVisible()
    })

    test('5.18: succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'testuser', 'password123')

      await expect(page.getByText('Test User (testuser) logged in')).toBeVisible()
    })
  })

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      await loginWith(page, 'testuser', 'password123')
      await expect(page.getByText('Test User (testuser) logged in')).toBeVisible()
    })

    test('5.19: a new blog can be created', async ({ page }) => {
      await createBlog(page, newBlog)

      await expect(page.locator('.notification.success')).toContainText(
        `a new blog ${newBlog.title} by ${newBlog.author} added`
      )
      await expect(page.locator('.blog').filter({ hasText: newBlog.title })).toBeVisible()
    })

    test('5.20: a blog can be liked', async ({ page }) => {
      await createBlog(page, newBlog)
      const blog = page.locator('.blog').filter({ hasText: newBlog.title })

      await blog.getByRole('button', { name: 'view' }).click()
      await expect(blog.locator('.blog-likes')).toHaveText('0')
      await blog.getByRole('button', { name: 'like' }).click()
      await expect(blog.locator('.blog-likes')).toHaveText('1')
    })

    test('5.21: the user who created a blog can delete it', async ({ page }) => {
      await createBlog(page, newBlog)
      const blog = page.locator('.blog').filter({ hasText: newBlog.title })

      page.on('dialog', (dialog) => dialog.accept())
      await blog.getByRole('button', { name: 'view' }).click()
      await blog.getByRole('button', { name: 'remove' }).click()

      await expect(page.locator('.notification.success')).toContainText(
        `blog ${newBlog.title} removed`
      )
      await expect(page.locator('.blog').filter({ hasText: newBlog.title })).toHaveCount(0)
    })
  })
})
