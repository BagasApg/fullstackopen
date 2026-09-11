const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, clickLike } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:5173/api/testing/purge')
    await request.post('http://localhost:5173/api/users', {
      data: {
        name: 'Bagas',
        username: 'bagas',
        password: '123'
      }
    })

  })

  describe('when during logging in', () => {
    beforeEach(async ({ page, request }) => {
      await page.goto('http://localhost:5173/login')

    })
    test('Login succeeds with the correct username/password combination', async ({ page }) => {

      await expect(page.getByText('log in to application')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()

      await loginWith(page, 'bagas', '123')

      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
      await expect(page.getByRole('link', { name: 'New blog' })).toBeVisible()

      console.log('yahu')
    })

    test('Login fails if the username/password is incorrect', async ({ page }) => {

      await expect(page.getByText('log in to application')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()

      await loginWith(page, 'wrong', 'incorrect')

      await expect(page.getByText('log in to application')).toBeVisible()
      await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible()

      await expect(page.getByText('wrong username or password')).toBeVisible()

      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
      await expect(page.getByRole('link', { name: 'New blog' })).not.toBeVisible()

    })

  })

  describe('when logged in', () => {
    beforeEach(async ({ page }) => {
      await page.goto('http://localhost:5173/login')
      await loginWith(page, 'bagas', '123')

    })

    test('A logged-in user can create a blog', async ({ page }) => {
      const newBlog = { title: 'blog of the day', author: 'Fresk', url: 'https://yahu.com' }

      await page.getByRole('link', { name: 'New blog' }).click()

      await expect(page.getByText('Create new')).toBeVisible()

      await createBlog(page, newBlog)

      // Does the alert come out?
      await expect(page.getByText(`Blog with title of '${newBlog.title}' by ${newBlog.author} added!`)).toBeVisible()

      // Does the user get redirected back to '/'
      await expect(page.getByText('blogs', { exact: true })).toBeVisible()
      await expect(page.getByRole('link', { name: newBlog.title })).toBeVisible()

    })

    test('A logged-in user can like blogs', async ({ page }) => {


      await createBlog(page, {
        title: 'first blog',
        author: 'Fresk',
        url: 'https://first.com'
      })

      await expect(page.getByText(`Blog with title of 'first blog' by Fresk added!`)).toBeVisible()

      await createBlog(page, {
        title: 'second blog',
        author: 'Seica',
        url: 'https://second.com'
      })
      await expect(page.getByText(`Blog with title of 'second blog' by Seica added!`)).toBeVisible()

      await createBlog(page, {
        title: 'third blog',
        author: 'Theodor',
        url: 'https://third.com'
      })
      await expect(page.getByText(`Blog with title of 'third blog' by Theodor added!`)).toBeVisible()

      await page.getByRole('link', { name: 'first blog' }).click()
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
      await page.getByRole('link', { name: 'Blogs' }).click()

      await page.getByRole('link', { name: 'second blog' }).click()
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
      await page.getByRole('link', { name: 'Blogs' }).click()

      await page.getByRole('link', { name: 'third blog' }).click()
      await page.getByRole('button', { name: 'Like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
      await page.getByRole('link', { name: 'Blogs' }).click()

    })
    test('A logged-in user can delete a blog', async ({ page }) => {
      await createBlog(page, {
        title: 'oh no im getting deleted ahh blog',
        author: 'Fresk',
        url: 'https://first.com'
      })

      await page.getByRole('link', { name: 'oh no im getting deleted ahh blog' }).click()

      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'Remove' }).click()

      await expect(page.getByRole('link', { name: 'oh no im getting deleted ahh blog' })).not.toBeVisible()

    })

  })

})
