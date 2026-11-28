/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from 'react'

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SET_NOTIFICATION':
      return action.payload
    case 'CLEAR_NOTIFICATION':
      return null
    default:
      return state
  }
}

const NotificationContext = createContext()

export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, null)

  return (
    <NotificationContext.Provider value={[notification, dispatch]}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotificationValue = () => useContext(NotificationContext)[0]

export const useNotificationDispatch = () => useContext(NotificationContext)[1]

let timeoutId = null

// Returns a function that shows a message for the given number of seconds.
export const useNotify = () => {
  const dispatch = useNotificationDispatch()
  return (message, seconds = 5) => {
    dispatch({ type: 'SET_NOTIFICATION', payload: message })
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => dispatch({ type: 'CLEAR_NOTIFICATION' }), seconds * 1000)
  }
}

export default NotificationContext
