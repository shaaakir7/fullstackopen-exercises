import { useDispatch, useSelector } from 'react-redux'

const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = () => {
  const good = useSelector((state) => state.good)
  const neutral = useSelector((state) => state.neutral)
  const bad = useSelector((state) => state.bad)
  const all = good + neutral + bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={all} />
        <StatisticLine text="average" value={(good - bad) / all} />
        <StatisticLine text="positive" value={`${(good / all) * 100} %`} />
      </tbody>
    </table>
  )
}

const App = () => {
  const dispatch = useDispatch()

  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={() => dispatch({ type: 'GOOD' })}>good</button>
      <button onClick={() => dispatch({ type: 'NEUTRAL' })}>neutral</button>
      <button onClick={() => dispatch({ type: 'BAD' })}>bad</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>reset stats</button>
      <h1>statistics</h1>
      <Statistics />
    </div>
  )
}

export default App
