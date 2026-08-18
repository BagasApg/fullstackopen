const LoginForm = ({
  handleSubmit,
  handleUsernameChange,
  handlePasswordChange,
  username,
  password
}) => (
  <div>
    <h2>log in to application</h2>
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="username">
          username
          <input type="text" name="username" value={username} onChange={handleUsernameChange} />
        </label>
      </div>
      <div>

        <label htmlFor="username">
          password
          <input type="password" name="password" value={password} onChange={handlePasswordChange} />
        </label>
      </div>

      <button type="submit">login</button>

    </form>
  </div>
)

export default LoginForm
