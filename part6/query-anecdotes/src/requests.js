const baseUrl = 'http://localhost:3001/anecdotes'

const handle = async (response) => {
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(body?.error ?? `Request failed with status ${response.status}`)
  }
  return body
}

export const getAnecdotes = () => fetch(baseUrl).then(handle)

export const createAnecdote = (content) =>
  fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, votes: 0 }),
  }).then(handle)

export const updateAnecdote = (anecdote) =>
  fetch(`${baseUrl}/${anecdote.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(anecdote),
  }).then(handle)
