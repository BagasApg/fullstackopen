const assert = require('node:assert')
const { describe, test, after, beforeEach } = require('node:test')

const mongoose = require('mongoose')
const supertest = require('supertest')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const app = require('../app')
const helper = require('./test_helper')

const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

console.log(helper.initialBlogs)

//

beforeEach(async () => {
  await User.deleteMany({})

  var { name, username, password } = helper.initialUsers[0]
  var passwordHash = await bcrypt.hash(password, 10)
  var user = new User({
    name, username, passwordHash
  })
  await user.save()

  var { name, username, password } = helper.initialUsers[1]
  passwordHash = await bcrypt.hash(password, 10)
  user = new User({
    name, username, passwordHash
  })
  await user.save()

  await Blog.deleteMany({})

  await Blog.insertMany(helper.initialBlogs)

})

// exercise 4.8
test.only('blogs returned in JSON format', async () => {
  console.log('starting test...')
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

test.only('blogs returned are in the correct amount', async () => {
  const response = await api.get('/api/blogs')
  console.log(response.body)
  assert.strictEqual(response.body.length, helper.initialBlogs.length)
})

// exercise 4.9
test.only('blogs returned have the id property instead of _id', async () => {
  const response = await api.get('/api/blogs')

  const allHaveId = response.body.every(blog => blog.id !== undefined && blog._id === undefined)

  assert.strictEqual(allHaveId, true)
})

// exercise 4.10
test.only('new blog can be successfully added', async () => {
  // Login
  const user = {
    username: 'sakutanlaz',
    password: 'Sakuta111'
  }

  const loginResponse = await api
    .post('/api/login')
    .send(user)

    .expect(200)
    .expect('Content-Type', /application\/json/)

  const newBlog = {
    title: 'Erat vel, malesuada, pulvinar odio bibendum pulvinar ut in amet euismod vestibulum. Fermentum et.',
    author: 'Azure',
    url: 'erat.sum.com',
    likes: 23
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${loginResponse.body.token}`)
    .send(newBlog)

    .expect(201)
    .expect('Content-Type', /application\/json/)

  // to check if blogs amount is changed
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

  // to check if added blog is really there
  const contents = blogsAtEnd.map(blog => blog.title)
  assert(contents.includes(newBlog.title))

  // to actually check, properties by properties, if added blog is really there
  const specificContents = blogsAtEnd.map(blog => ({
    title: blog.title,
    author: blog.author,
    url: blog.url,
    likes: blog.likes,
  }))

  assert.deepStrictEqual(specificContents[2], newBlog)

})

test.only('blog added with no token sent is NOT added', async () => {

  const newBlog = {
    title: 'Erat vel, malesuada, pulvinar odio bibendum pulvinar ut in amet euismod vestibulum. Fermentum et.',
    author: 'Azure',
    url: 'erat.sum.com',
    likes: 23
  }

  await api
    .post('/api/blogs')
    .send(newBlog)

    .expect(401)

  // to check if blogs amount is NOT changed
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

  // to check if added blog is really NOT there
  const contents = blogsAtEnd.map(blog => blog.title)
  assert(!contents.includes(newBlog.title))

})

test.only('blog with likes property missing can still be added with the likes set 0 as default', async () => {
  // Login
  const user = {
    username: 'sakutanlaz',
    password: 'Sakuta111'
  }

  const loginResponse = await api
    .post('/api/login')
    .send(user)

    .expect(200)
    .expect('Content-Type', /application\/json/)

  const newBlog = {
    title: 'Erat vel, malesuada, pulvinar odio bibendum pulvinar ut in amet euismod vestibulum. Fermentum et.',
    author: 'Azure',
    url: 'erat.sum.com',
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${loginResponse.body.token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  // to check if blogs amount is changed
  const blogsAtEnd = await helper.blogsInDb()
  assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

  // to check if added blog is really there
  const contents = blogsAtEnd.map(blog => blog.title)
  assert(contents.includes(newBlog.title))

  // to check if added blog has 0 like
  assert.strictEqual(blogsAtEnd[2].likes, 0)

})

describe.only('blog with title or url property missing can not be added', () => {
  test('with no title', async () => {
    // Login
    const user = {
      username: 'sakutanlaz',
      password: 'Sakuta111'
    }

    const loginResponse = await api
      .post('/api/login')
      .send(user)

      .expect(200)
      .expect('Content-Type', /application\/json/)

    const newNoTitle = {
      author: 'Azure',
      url: 'erat.sum.com',
      likes: 33
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${loginResponse.body.token}`)
      .send(newNoTitle)
      .expect(400)
      .expect('Content-Type', /application\/json/)


    // to check if blogs amount is still the same
    const blogsAtEnd = await helper.blogsInDb()
    // console.log(blogsAtEnd.length, helper.initialBlogs.length)
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

  })

  test('with no url', async () => {

    // Login
    const user = {
      username: 'sakutanlaz',
      password: 'Sakuta111'
    }

    const loginResponse = await api
      .post('/api/login')
      .send(user)

      .expect(200)
      .expect('Content-Type', /application\/json/)

    const newNoUrl = {
      title: 'Erat vel, malesuada, pulvinar odio bibendum pulvinar ut in amet euismod vestibulum. Fermentum et.',
      author: 'Azure',
      likes: 33
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${loginResponse.body.token}`)
      .send(newNoUrl)
      .expect(400)
      .expect('Content-Type', /application\/json/)


    // to check if blogs amount is still the same
    const blogsAtEnd = await helper.blogsInDb()
    // console.log(blogsAtEnd.length, helper.initialBlogs.length)
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)

  })
})

describe('deletion of a blog post', () => {
  test('succeeds with statuscode 204 if id is valid', async () => {

    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()

    const ids = blogsAtEnd.map(b => b.id)
    assert(!ids.includes(blogToDelete.id))

    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)
  })
})

describe('updating a blog post likes', () => {
  test('succeeds with statuscode 200 if id is valid', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToUpdate = blogsAtStart[0]

    blogToUpdate.likes += 67

    await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send(blogToUpdate)
      .expect(200)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length)

    assert.strictEqual(blogsAtEnd[0].likes, blogToUpdate.likes)
  })
})


describe('auth', () => {
  describe('blog creation', () => {
    test('blog creation request with valid authorization bearer token is added', async () => {
      const blogsAtStart = await helper.blogsInDb()

      // Login first to get token 
      const user = {
        username: 'nilouasaaz',
        password: 'Nilou111'
      }

      const response = await api
        .post('/api/login')
        .send(user)

        .expect(200)
        .expect('Content-Type', /application\/json/)

      const token = response.body.token

      // Trying to create
      const blog = {
        title: 'I love Nilou',
        author: 'Sakuta',
        url: 'noway.com',
        likes: 55
      }

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${token}`)
        .send(blog)

        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, blogsAtStart.length + 1)

      console.log(blogsAtEnd)
      const titles = blogsAtEnd.map(b => b.title)
      assert(titles.includes(blog.title))
    })

    test('blog creation request with INVALID authorization bearer token is NOT added', async () => {

      const blogsAtStart = await helper.blogsInDb()

      // Trying to create
      const blog = {
        title: 'I love Nilou',
        author: 'Sakuta',
        url: 'noway.com',
        likes: 55
      }

      const invalidToken = jwt.sign({
        username: 'xd',
      }, process.env.SECRET)

      await api
        .post('/api/blogs')
        .set('Authorization', `Bearer ${invalidToken}`)
        .send(blog)

        .expect(401)
      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, blogsAtStart.length)

      const titles = blogsAtEnd.map(b => b.title)
      assert(!titles.includes(blog.title))
    })

    test('blog creation request with NO authorization bearer token is NOT added', async () => {

      const blogsAtStart = await helper.blogsInDb()

      // Trying to create
      const blog = {
        title: 'I love Nilou',
        author: 'Sakuta',
        url: 'noway.com',
        likes: 55
      }


      await api
        .post('/api/blogs')
        .send(blog)

        .expect(401)
      const blogsAtEnd = await helper.blogsInDb()
      assert.strictEqual(blogsAtEnd.length, blogsAtStart.length)

      const titles = blogsAtEnd.map(b => b.title)
      assert(!titles.includes(blog.title))
    })


  })
})

describe('blog deletion', () => {
  test('with the CORRECT user', async () => {
    const blogsAtStart = await helper.blogsInDb()

    // Login first to get token 
    const user = {
      username: 'nilouasaaz',
      password: 'Nilou111'
    }

    const response = await api
      .post('/api/login')
      .send(user)

      .expect(200)
      .expect('Content-Type', /application\/json/)

    const token = response.body.token

    // Create a blog
    const newBlog = {
      title: 'This is controversial',
      author: 'Coe Deeng',
      url: 'contro.com',
      likes: 11
    }

    const savedBlog = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    let blogsAtEnd = await helper.blogsInDb()
    // [CHECK] Check if really added
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length + 1)

    // [CHECK] Check if really added
    let titles = blogsAtEnd.map(blog => blog.title)
    assert(titles.includes(newBlog.title))

    // Now delete the said blog
    await api
      .delete(`/api/blogs/${savedBlog.body.id}`)
      .set('Authorization', `Bearer ${token}`)

      .expect(204)

    blogsAtEnd = await helper.blogsInDb()
    // [CHECK] Check if really deleted
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length)

    // [CHECK] Check if really deleted
    titles = blogsAtEnd.map(blog => blog.title)
    assert(!titles.includes(newBlog.title))
  })

  test('with the INCORRECT user', async () => {
    const blogsAtStart = await helper.blogsInDb()

    // Login first to get token 
    const user = {
      username: 'nilouasaaz',
      password: 'Nilou111'
    }
    const response = await api
      .post('/api/login')
      .send(user)

      .expect(200)
      .expect('Content-Type', /application\/json/)


    let token = response.body.token

    // Create a blog
    const newBlog = {
      title: 'This is controversial',
      author: 'Coe Deeng',
      url: 'contro.com',
      likes: 11
    }

    const savedBlog = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    let blogsAtEnd = await helper.blogsInDb()
    // [CHECK] Check if really added
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length + 1)

    // [CHECK] Check if really added
    let titles = blogsAtEnd.map(blog => blog.title)
    assert(titles.includes(newBlog.title))

    // Login as another user

    const anotherUser = {
      username: 'sakutanlaz',
      password: 'Sakuta111'
    }

    const anotherResponse = await api
      .post('/api/login')
      .send(anotherUser)

      .expect(200)

    token = anotherResponse.body.token

    // Now delete the said blog
    await api
      .delete(`/api/blogs/${savedBlog.body.id}`)
      .set('Authorization', `Bearer ${token}`)

      .expect(403)

    blogsAtEnd = await helper.blogsInDb()
    // [CHECK] Check if really NOT deleted
    assert.strictEqual(blogsAtEnd.length, blogsAtStart.length + 1)

    // [CHECK] Check if really NOT deleted
    titles = blogsAtEnd.map(blog => blog.title)
    assert(titles.includes(newBlog.title))
  })
})

after(async () => {
  await mongoose.connection.close()
})
