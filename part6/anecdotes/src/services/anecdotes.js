const baseUrl = 'http://localhost:3001/anecdotes'

const request = async (url, options) => {
  const response = await fetch(url, options)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.status === 204 ? null : response.json()
}

const jsonOptions = (method, body) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

const getAll = () => request(baseUrl)

const createNew = (content) =>
  request(baseUrl, jsonOptions('POST', { content, votes: 0 }))

const update = (anecdote) =>
  request(`${baseUrl}/${anecdote.id}`, jsonOptions('PUT', anecdote))

const remove = (id) => request(`${baseUrl}/${id}`, { method: 'DELETE' })

export default { getAll, createNew, update, remove }
