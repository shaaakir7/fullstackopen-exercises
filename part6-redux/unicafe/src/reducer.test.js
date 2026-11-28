import { describe, expect, test } from 'vitest'
import deepFreeze from 'deep-freeze'
import counterReducer from './reducer'

describe('unicafe reducer', () => {
  const initialState = {
    good: 0,
    neutral: 0,
    bad: 0,
  }

  test('should return a proper initial state when called with undefined state', () => {
    const action = { type: 'DO_NOTHING' }

    const newState = counterReducer(undefined, action)
    expect(newState).toEqual(initialState)
  })

  test('good is incremented', () => {
    const state = initialState
    deepFreeze(state)

    const newState = counterReducer(state, { type: 'GOOD' })
    expect(newState).toEqual({ good: 1, neutral: 0, bad: 0 })
  })

  test('neutral is incremented', () => {
    const state = initialState
    deepFreeze(state)

    const newState = counterReducer(state, { type: 'NEUTRAL' })
    expect(newState).toEqual({ good: 0, neutral: 1, bad: 0 })
  })

  test('bad is incremented', () => {
    const state = initialState
    deepFreeze(state)

    const newState = counterReducer(state, { type: 'BAD' })
    expect(newState).toEqual({ good: 0, neutral: 0, bad: 1 })
  })

  test('reset returns the initial state', () => {
    const state = { good: 3, neutral: 2, bad: 1 }
    deepFreeze(state)

    const newState = counterReducer(state, { type: 'RESET' })
    expect(newState).toEqual(initialState)
  })
})
