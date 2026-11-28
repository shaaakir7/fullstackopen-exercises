import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

const blog = {
  id: '1',
  title: 'Component testing is done with react-testing-library',
  author: 'Test Author',
  url: 'https://example.com/testing',
  likes: 4,
  user: { username: 'testuser', name: 'Test User' },
}

const renderBlog = (handleLike = vi.fn()) =>
  render(
    <Blog
      blog={blog}
      handleLike={handleLike}
      handleDelete={vi.fn()}
      canDelete={true}
    />
  )

test('5.13: renders title and author but not url or likes by default', () => {
  renderBlog()

  expect(screen.getByText(blog.title)).toBeInTheDocument()
  expect(screen.getByText(blog.author, { exact: false })).toBeInTheDocument()
  expect(screen.queryByText(blog.url)).not.toBeInTheDocument()
  expect(screen.queryByText('likes', { exact: false })).not.toBeInTheDocument()
})

test('5.14: url and likes are shown after clicking the view button', async () => {
  renderBlog()

  const user = userEvent.setup()
  await user.click(screen.getByText('view'))

  expect(screen.getByText(blog.url)).toBeInTheDocument()
  expect(screen.getByText('likes', { exact: false })).toBeInTheDocument()
  expect(screen.getByText(String(blog.likes))).toBeInTheDocument()
})

test('5.15: clicking the like button twice calls the handler twice', async () => {
  const handleLike = vi.fn()
  renderBlog(handleLike)

  const user = userEvent.setup()
  await user.click(screen.getByText('view'))
  const likeButton = screen.getByText('like')
  await user.click(likeButton)
  await user.click(likeButton)

  expect(handleLike).toHaveBeenCalledTimes(2)
})
