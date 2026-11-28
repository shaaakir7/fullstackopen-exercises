const express = require('express')
const app = express()

app.use(express.json())

let notes = [
  { id: 1, content: 'HTML is easy', important: true },
  { id: 2, content: 'Browser can execute only JavaScript', important: false },
  { id: 3, content: 'GET and POST are the most important methods of HTTP protocol', important: true }
]

app.get('/api/notes', (req, res) => {
  res.json(notes)
})

app.get('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id)
  const note = notes.find(n => n.id === id)
  note ? res.json(note) : res.status(404).end()
})

app.post('/api/notes', (req, res) => {
  const body = req.body
  if (!body.content) {
    return res.status(400).json({ error: 'content missing' })
  }
  const note = {
    id: Math.floor(Math.random() * 10000),
    content: body.content,
    important: body.important || false
  }
  notes = notes.concat(note)
  res.json(note)
})

const PORT = 3001
const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`))

module.exports = { app, server }