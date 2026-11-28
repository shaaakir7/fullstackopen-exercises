import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('5.16: form calls createBlog with the right details on submit', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog} />)

  await user.type(screen.getByPlaceholderText('title'), 'Testing forms')
  await user.type(screen.getByPlaceholderText('author'), 'Form Author')
  await user.type(screen.getByPlaceholderText('url'), 'https://example.com/forms')
  await user.click(screen.getByText('create'))

  expect(createBlog).toHaveBeenCalledTimes(1)
  expect(createBlog.mock.calls[0][0]).toEqual({
    title: 'Testing forms',
    author: 'Form Author',
    url: 'https://example.com/forms',
  })
})
