import { useState, useImperativeHandle } from 'react'

const Togglable = ({ buttonLabel, children, ref }) => {
  const [visible, setVisible] = useState(false)

  const toggleVisibility = () => setVisible(!visible)

  useImperativeHandle(ref, () => ({ toggleVisibility }))

  if (!visible) {
    return (
      <div>
        <button onClick={toggleVisibility}>{buttonLabel}</button>
      </div>
    )
  }

  return (
    <div>
      {children}
      <button onClick={toggleVisibility}>cancel</button>
    </div>
  )
}

export default Togglable
