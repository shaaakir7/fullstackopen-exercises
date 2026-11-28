import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import anecdoteService from '../services/anecdotes'

const byVotes = (a, b) => b.votes - a.votes

export const initializeAnecdotes = createAsyncThunk(
  'anecdotes/initialize',
  () => anecdoteService.getAll()
)

export const createAnecdote = createAsyncThunk(
  'anecdotes/create',
  (content) => anecdoteService.createNew(content)
)

export const voteAnecdote = createAsyncThunk(
  'anecdotes/vote',
  (anecdote) =>
    anecdoteService.update(anecdote.id, { ...anecdote, votes: anecdote.votes + 1 })
)

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(initializeAnecdotes.fulfilled, (state, action) =>
        action.payload.toSorted(byVotes)
      )
      .addCase(createAnecdote.fulfilled, (state, action) => {
        state.push(action.payload)
        state.sort(byVotes)
      })
      .addCase(voteAnecdote.fulfilled, (state, action) => {
        const updated = action.payload
        const index = state.findIndex((a) => a.id === updated.id)
        state[index] = updated
        state.sort(byVotes)
      })
  },
})

export default anecdoteSlice.reducer
