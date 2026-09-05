const loginWith = async (page, username, password) => {

  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)

  await page.getByRole('button', { name: 'login' }).click()

}

const createBlog = async (page, blog) => {
  await page.getByRole('button', { name: 'New Blog' }).click()

  await page.getByLabel('title').fill(blog.title)
  await page.getByLabel('author').fill(blog.author)
  await page.getByLabel('url').fill(blog.url)

  await page.getByRole('button', { name: 'create' }).click()

  await page.getByText(`${blog.title} ${blog.author}`).waitFor()
}

const clickLike = async (page, author, amount) => {
  

  const blog = await page.getByText(author)

  for (let i = 1; i <= amount; i++) {
    await blog.getByRole('button', { name: 'Show' }).click()

    if (await blog.getByRole('button', { name: 'Show' }).isVisible()) {

      await blog.getByRole('button', { name: 'Show' }).click()
    }

    await blog.getByRole('button', { name: 'Like' }).click()
    await blog.getByText(`likes ${i}`).waitFor()

    await blog.getByRole('button', { name: 'Hide' }).click()
  }

}

export {
  loginWith,
  createBlog,
  clickLike
}
