const supertest = require('supertest')
const { app, server } = require('../index')

const api = supertest(app)

test('notes are returned as json', async () => {
  await api
    .get('/api/notes')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

test('there are three notes', async () => {
  const response = await api.get('/api/notes')
  expect(response.body).toHaveLength(3)
})

test('the first note is about HTML', async () => {
  const response = await api.get('/api/notes')
  expect(response.body[0].content).toBe('HTML is easy')
})

test('a valid note can be added', async () => {
  const newNote = { content: 'async/await simplifies making async calls', important: true }
  await api
    .post('/api/notes')
    .send(newNote)
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

test('note without content is not added', async () => {
  await api
    .post('/api/notes')
    .send({ important: true })
    .expect(400)
})

afterAll(async () => {
  await server.close()
})