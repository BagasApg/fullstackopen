const assert = require('node:assert')
const { describe, test, beforeEach, after } = require('node:test')

const mongoose = require('mongoose')
const supertest = require('supertest')

const app = require('../app')
const helper = require('./test_helper')
const bcrypt = require('bcrypt')
const User = require('../models/user')

const api = supertest(app)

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


})

test.only('get all users', async () => {
  const usersAtStart = await api.get('/api/users')
    .expect(200)
    .expect('Content-Type', /application\/json/)
  assert.strictEqual(usersAtStart.body.length, helper.initialUsers.length)
})

test.only('a valid user can be added with 201 statuscode', async () => {
  const usersAtStart = await helper.usersInDb()

  const newUser = {
    name: 'Azure',
    username: 'Azuresanl',
    password: 'dino412'
  }

  await api
    .post('/api/users')
    .send(newUser)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const usersAtEnd = await helper.usersInDb()
  assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

  const usernames = usersAtEnd.map(u => u.username)
  assert(usernames.includes(newUser.username))

})

describe.only('username validation', () => {
  test('if missing', async () => {
    const usersAtStart = await helper.usersInDb()
    const newUser = {
      name: 'Azure',

      password: '14121'
    }

    console.log(usersAtStart, newUser)


    await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtStart.length, usersAtEnd.length)

    const usernames = usersAtEnd.map(u => u.username)
    assert(!usernames.includes(newUser.username))
  })

  test('if less than 3 characters long', async () => {

    const usersAtStart = await helper.usersInDb()

    const newUser = {
      name: 'Azure',
      username: 'Az',
      password: 'fdsdae'
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtStart.length, usersAtEnd.length)

    const usernames = usersAtEnd.map(u => u.username)
    assert(!usernames.includes(newUser.username))
  })

  test('if already exists', async () => {

    const usersAtStart = await helper.usersInDb()

    const newUser = {
      name: 'Azure',
      username: 'azureeasfe',
      password: 'fdsdae'
    }

    await api
      .post('/api/users')
      .send(newUser)

    await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map(u => u.username)
    assert(usernames.includes(newUser.username))
  })
})

describe.only('password validation', () => {
  test('if missing', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      name: 'Azure',
      username: 'Azuresanl',
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtStart.length, usersAtEnd.length)

    const usernames = usersAtEnd.map(u => u.username)
    assert(!usernames.includes(newUser.username))
  })

  test('if less than 3 characters long', async () => {

    const usersAtStart = await helper.usersInDb()

    const newUser = {
      name: 'Azure',
      username: 'Azuresanl',
      password: 'fd'
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.strictEqual(usersAtStart.length, usersAtEnd.length)

    const usernames = usersAtEnd.map(u => u.username)
    assert(!usernames.includes(newUser.username))
  })
})

after(async () => {
  await mongoose.connection.close()
})
