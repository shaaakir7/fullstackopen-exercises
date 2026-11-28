import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { useAnecdoteStore, selectVisibleAnecdotes } from './store'
import { useNotificationStore } from './notificationStore'
import anecdoteService from './services/anecdotes'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}))

const initialAnecdotes = [
  { content: 'Make it work, then make it fast', id: '1', votes: 0 },
  { content: 'Untested code is broken code', id: '2', votes: 3 },
  { content: 'Real artists ship code', id: '3', votes: 7 },
]

const actions = () => useAnecdoteStore.getState().actions

beforeEach(() => {
  vi.clearAllMocks()
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
})

describe('anecdote store', () => {
  it('initialize loads anecdotes from the backend', async () => {
    anecdoteService.getAll.mockResolvedValue(initialAnecdotes)

    await actions().initialize()

    expect(useAnecdoteStore.getState().anecdotes).toEqual(initialAnecdotes)
  })

  it('add appends the anecdote returned by the backend', async () => {
    useAnecdoteStore.setState({ anecdotes: initialAnecdotes })
    const created = { content: 'Brand new', id: '4', votes: 0 }
    anecdoteService.createNew.mockResolvedValue(created)

    await actions().add('Brand new')

    expect(anecdoteService.createNew).toHaveBeenCalledWith('Brand new')
    expect(useAnecdoteStore.getState().anecdotes).toEqual([
      ...initialAnecdotes,
      created,
    ])
  })

  it('vote increments only the voted anecdote and persists it', async () => {
    useAnecdoteStore.setState({ anecdotes: initialAnecdotes })
    anecdoteService.update.mockImplementation(async (a) => a)

    await actions().vote('2')

    expect(anecdoteService.update).toHaveBeenCalledWith({
      content: 'Untested code is broken code',
      id: '2',
      votes: 4,
    })
    const votes = useAnecdoteStore.getState().anecdotes.map((a) => a.votes)
    expect(votes).toEqual([0, 4, 7])
  })

  it('vote does not mutate the previous state', async () => {
    const before = initialAnecdotes.map((a) => ({ ...a }))
    useAnecdoteStore.setState({ anecdotes: before })
    anecdoteService.update.mockImplementation(async (a) => a)

    await actions().vote('1')

    expect(before[0].votes).toBe(0)
    expect(useAnecdoteStore.getState().anecdotes[0].votes).toBe(1)
  })

  it('remove deletes the anecdote from the store and backend', async () => {
    useAnecdoteStore.setState({ anecdotes: initialAnecdotes })
    anecdoteService.remove.mockResolvedValue(null)

    await actions().remove('1')

    expect(anecdoteService.remove).toHaveBeenCalledWith('1')
    expect(useAnecdoteStore.getState().anecdotes.map((a) => a.id)).toEqual([
      '2',
      '3',
    ])
  })

  it('setFilter stores the filter text', () => {
    actions().setFilter('code')

    expect(useAnecdoteStore.getState().filter).toBe('code')
  })
})

describe('selectVisibleAnecdotes', () => {
  it('sorts anecdotes by votes, most voted first', () => {
    const visible = selectVisibleAnecdotes({ anecdotes: initialAnecdotes, filter: '' })

    expect(visible.map((a) => a.id)).toEqual(['3', '2', '1'])
  })

  it('keeps only anecdotes matching the filter, case-insensitively', () => {
    const visible = selectVisibleAnecdotes({ anecdotes: initialAnecdotes, filter: 'CODE' })

    expect(visible.map((a) => a.id)).toEqual(['3', '2'])
  })
})

describe('notification store', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('shows a message and clears it after the given time', () => {
    useNotificationStore.getState().actions.show('hello', 5)
    expect(useNotificationStore.getState().message).toBe('hello')

    vi.advanceTimersByTime(5000)
    expect(useNotificationStore.getState().message).toBe('')
  })
})
