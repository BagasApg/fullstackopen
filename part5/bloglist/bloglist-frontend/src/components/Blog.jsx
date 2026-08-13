import { useState } from 'react'

const Blog = ({ blog, iteration, selected, handleSelected }) => {

  const hidden = { display: selected === iteration ? '' : 'none' }
  const shown = { display: selected === iteration ? 'none' : '' }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (

    <div style={blogStyle}>
      {blog.title} {blog.author}
      <button style={hidden} onClick={() => handleSelected(iteration)}>Hide</button>
      <button style={shown} onClick={() => handleSelected(iteration)}>Show</button>
      <div style={hidden}>

        <div>
          {blog.url}
        </div>
        <div>
          likes {blog.likes}
          <button>Like</button>
        </div>
        <div>
          {blog.user.name}
        </div>
      </div >
    </div >
  )
}

export default Blog
