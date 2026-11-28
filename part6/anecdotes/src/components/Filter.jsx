import { useFilter, useAnecdoteActions } from '../store'

const Filter = () => {
  const filter = useFilter()
  const { setFilter } = useAnecdoteActions()

  return (
    <div style={{ marginBottom: 10 }}>
      filter{' '}
      <input
        data-testid="filter"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
    </div>
  )
}

export default Filter
