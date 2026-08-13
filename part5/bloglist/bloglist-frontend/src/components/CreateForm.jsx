const CreateForm = ({
  handleSubmit,
  handleTitleChange,
  handleAuthorChange,
  handleUrlChange,

  title, author, url
}) => {
  return (
    <div>
      <h2>Create new</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label for="title">
            title:
            <input type="text" name="title" value={title} onChange={handleTitleChange} />
          </label>
        </div>
        <div>
          <label for="author">
            author:
            <input type="text" name="author" value={author} onChange={handleAuthorChange} />
          </label>
        </div>
        <div>
          <label for="url">
            url:
            <input type="text" name="url" value={url} onChange={handleUrlChange} />
          </label>
        </div>
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default CreateForm
