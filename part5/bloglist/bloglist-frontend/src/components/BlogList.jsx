import { useState } from 'react'

import Blog from './Blog'

const BlogList = ({ user, blogs }) => {
  const [currentSelected, setCurrentSelected] = useState(null)

  const switchSelectedBlog = (i) => {
    if (currentSelected === i) {
      return setCurrentSelected(null)
    }

    setCurrentSelected(i)

  }
  return (
    <div>

      <h2>blogs</h2>
      {([...blogs].sort((a, b) => b.likes - a.likes)).map((blog, i) => (<Blog user={user} handleLike={() => handleLike(blog)} handleSelected={switchSelectedBlog} handleRemove={() => handleRemove(blog)} selected={currentSelected} key={blog.id} blog={blog} />))}
    </div>
  )

}

export default BlogList
