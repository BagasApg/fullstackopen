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

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {

    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByText('username')).toBeVisible()
    await expect(page.getByText('password')).toBeVisible()
    await expect(page.getByText('login')).toBeVisible()
  })

  test('blogs are sorted by likes most to least', async ({ page }) => {
    await loginWith(page, 'bagas', '123')

    await createBlog(page, {
      title: 'The mediocre',
      author: 'Fier',
      url: 'one.com'
    })

    await createBlog(page, {
      title: 'The worst',
      author: 'Sean',
      url: 'two.com'
    })

    await createBlog(page, {
      title: 'The popular',
      author: 'Tray',
      url: 'three.com'
    })

    // Are they sorted by their creation order?
    let blogs = await page.getByRole('button', { name: 'Show' }).all()

    await expect(await blogs[0].locator('..').getByText('The mediocre')).toBeVisible()
    await expect(await blogs[1].locator('..').getByText('The worst')).toBeVisible()
    await expect(await blogs[2].locator('..').getByText('The popular')).toBeVisible()

    await page.pause()
    await clickLike(page, 'Fier', 3)
    await clickLike(page, 'Sean', 1)
    await clickLike(page, 'Tray', 5)

    // After getting likes, are they sorted by their likes?
    await expect(await blogs[0].locator('..').getByText('The popular')).toBeVisible()
    await expect(await blogs[1].locator('..').getByText('The mediocre')).toBeVisible()
    await expect(await blogs[2].locator('..').getByText('The worst')).toBeVisible()

  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'bagas', '123')

      await page.getByText('blogs').waitFor()

      await expect(page.getByText('Bagas logged in')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'bagas', 'wrongaf')

      await expect(page.getByText('Bagas logged in')).not.toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()

      await expect(page.getByText('wrong username or password')).toBeVisible()

      await expect(page.getByText('log in to application')).toBeVisible()
      await expect(page.getByRole('button', { name: 'login' })).toBeVisible()

    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'bagas', '123')

    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, { title: 'bagas', author: 'sakuta', url: 'ask.com' })

      // Blog with title of 'bagas' by awsk added!
      await expect(page.getByText(`Blog with title of 'bagas' by sakuta added!`)).toBeVisible()

      await expect(page.getByText('bagas sakutaHideShowask.')).toBeVisible()

      await page.getByRole('button', { name: 'Show' }).click()

      await expect(page.getByRole('button', { name: 'Hide' })).toBeVisible()
      await expect(page.getByText('ask.com')).toBeVisible()
      await expect(page.getByRole('button', { name: 'Like' })).toBeVisible()
      await expect(page.getByText('likes 0')).toBeVisible()
      await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible()

    })

    describe('and a note exists', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, { title: 'bagas', author: 'sakuta', url: 'ask.com' })

        await page.getByText('Show').waitFor()
      })

      test('can be liked', async ({ page }) => {
        await page.getByRole('button', { name: 'Show' }).click()

        // is the amount of like starts at 0?
        await expect(page.getByText('likes 0')).toBeVisible()

        await page.getByRole('button', { name: 'Like' }).click()

        await expect(page.getByText('likes 1')).toBeVisible()

        // twice!
        await page.getByRole('button', { name: 'Like' }).click()

        await expect(page.getByText('likes 2')).toBeVisible()

      })
    })
  })

  describe('When another user exists', () => {
    beforeEach(async ({ page, request }) => {

      await request.post('http://localhost:5173/api/users', {
        data: {
          name: 'Nilou',
          username: 'nilou',
          password: '123'
        }
      })
    })

    test('the second user can log in', async ({ page }) => {
      await loginWith(page, 'nilou', '123')

      await expect(page.getByText('Nilou logged in')).toBeVisible()

    })

    test('a blog can be deleted ONLY by the creator', async ({ page }) => {
      await loginWith(page, 'bagas', '123')
      await page.getByText('Bagas logged in').waitFor()

      await createBlog(page, { title: 'Blog by A', author: 'A guy', url: 'thea.com' })

      await expect(page.getByText('Blog by A A guyHideShowthea.')).toBeVisible()

      await page.getByRole('button', { name: 'Show' }).click()
      await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible()

      page.on('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'Delete' }).click()


      // Is it still there?
      await expect(page.getByText('Blog by A A guyHideShowthea.')).not.toBeVisible()

    })

    test('a blog deletion button can be seen ONLY by the creator', async ({ page }) => {
      // user A creates blog 
      await loginWith(page, 'bagas', '123')
      await page.getByText('Bagas logged in').waitFor()

      await createBlog(page, { title: 'Blog by A', author: 'A guy', url: 'thea.com' })

      await page.getByRole('button', { name: 'Show' }).click()
      await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible()
      await page.getByRole('button', { name: 'Hide' }).click()

      // user A logs out
      await page.getByRole('button', { name: 'logout' }).click()

      await page.getByText('log in to application').waitFor()

      // user B logs in
      await loginWith(page, 'nilou', '123')
      await page.getByText('Nilou logged in').waitFor()

      await page.getByRole('button', { name: 'Show' }).click()
      await expect(page.getByRole('button', { name: 'Delete' })).not.toBeVisible()
    })


  })
})
