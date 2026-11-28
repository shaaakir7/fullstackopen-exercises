import { useState, useImperativeHandle } from 'react'
import PropTypes from 'prop-types'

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

Togglable.propTypes = {
  buttonLabel: PropTypes.string.isRequired,
  children: PropTypes.node,
  ref: PropTypes.oneOfType([PropTypes.func, PropTypes.object]),
}

export default Togglable
