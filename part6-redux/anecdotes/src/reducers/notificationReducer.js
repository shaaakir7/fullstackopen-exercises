const notificationReducer = (state = null, action) => {
  switch (action.type) {
    case 'NOTIFY':
      return action.payload
    case 'CLEAR':
      return null
    default:
      return state
  }
}

export const setNotification = (message) => ({
  type: 'NOTIFY',
  payload: message,
})

export const clearNotification = () => ({ type: 'CLEAR' })

export default notificationReducer
