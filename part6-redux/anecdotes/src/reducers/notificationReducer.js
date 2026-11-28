import { createSlice } from '@reduxjs/toolkit'

const notificationSlice = createSlice({
  name: 'notification',
  initialState: null,
  reducers: {
    setNotification(state, action) {
      return action.payload
    },
    clearNotification() {
      return null
    },
  },
})

export const { setNotification, clearNotification } = notificationSlice.actions

let timeoutId = null

// Shows a message and clears it after the given number of seconds. A newer
// notification restarts the timer instead of being cut short by an old one.
export const notify = (message, seconds = 5) => (dispatch) => {
  dispatch(setNotification(message))
  clearTimeout(timeoutId)
  timeoutId = setTimeout(() => dispatch(clearNotification()), seconds * 1000)
}

export default notificationSlice.reducer
