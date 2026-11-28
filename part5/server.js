import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

const PORT = 3003
const TOKEN = 'fake-token-123'

const user = { username: 'testuser', password: 'password123', name: 'Test User' }
const otherUser = { username: 'otheruser', name: 'Other User' }

const initialBlogs = () => [
  {
    id: '1',
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
    user: { username: user.username, name: user.name },
  },
  {
    id: '2',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'https://homepages.cwi.nl/~storm/teaching/reader/Dijkstra68.pdf',
    likes: 5,
    user: otherUser,
  },
  {
    id: '3',
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
    user: otherUser,
  },
]

let blogs = initialBlogs()
let nextId = 4

const isAuthorized = (req) => req.get('authorization') === `Bearer ${TOKEN}`

app.post('/api/login', (req, res) => {
  const { username, password } = req.body
  if (username !== user.username || password !== user.password) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  res.json({ token: TOKEN, username: user.username, name: user.name })
})

app.get('/api/blogs', (req, res) => {
  res.json(blogs)
})

app.post('/api/blogs', (req, res) => {
  if (!isAuthorized(req)) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  const { title, author, url, likes } = req.body
  if (!title || !url) {
    return res.status(400).json({ error: 'title and url are required' })
  }
  const blog = {
    id: String(nextId++),
    title,
    author: author || '',
    url,
    likes: likes || 0,
    user: { username: user.username, name: user.name },
  }
  blogs.push(blog)
  res.status(201).json(blog)
})

app.put('/api/blogs/:id', (req, res) => {
  const blog = blogs.find((b) => b.id === req.params.id)
  if (!blog) {
    return res.status(404).json({ error: 'blog not found' })
  }
  const updated = { ...blog, likes: Number(req.body.likes ?? blog.likes) }
  blogs = blogs.map((b) => (b.id === blog.id ? updated : b))
  res.json(updated)
})

app.delete('/api/blogs/:id', (req, res) => {
  if (!isAuthorized(req)) {
    return res.status(401).json({ error: 'token missing or invalid' })
  }
  const blog = blogs.find((b) => b.id === req.params.id)
  if (!blog) {
    return res.status(404).json({ error: 'blog not found' })
  }
  if (blog.user.username !== user.username) {
    return res.status(403).json({ error: 'only the creator can delete a blog' })
  }
  blogs = blogs.filter((b) => b.id !== blog.id)
  res.status(204).end()
})

// Resets the in-memory data; used by the Playwright end-to-end tests
app.post('/api/testing/reset', (req, res) => {
  blogs = initialBlogs()
  nextId = 4
  res.status(204).end()
})

app.listen(PORT, () => {
  console.log(`Blog server running on http://localhost:${PORT}`)
})
