// Write your JS code here
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    errorMsg: '',
    showSubmitError: false,
  }

  onSubmitResponse = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({showSubmitError: true, errorMsg})
  }

  onChangeSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      this.onSubmitResponse(data.jwt_token)
      //   console.log(data)
    } else {
      const data = await response.json()
      //   console.log(data.error_msg)
      this.onSubmitFailure(data.error_msg)
    }
  }

  onChangeUser = event => {
    this.setState({username: event.target.value})
  }

  onChangePass = event => {
    this.setState({password: event.target.value})
  }

  onUsernameChange = () => {
    const {username} = this.state
    return (
      <>
        <label htmlFor="username">USERNAME</label>
        <br />
        <input
          required
          className="username-input"
          placeholder="Username"
          value={username}
          type="text"
          id="username"
          onChange={this.onChangeUser}
        />
      </>
    )
  }

  onPasswordChange = () => {
    const {password} = this.state
    return (
      <div>
        <label htmlFor="password">PASSWORD</label>
        <br />
        <input
          className="username-input"
          value={password}
          type="password"
          id="password"
          placeholder="Password"
          onChange={this.onChangePass}
        />
      </div>
    )
  }

  render() {
    const {showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-container">
        <div>
          <img
            className="login-form-logo"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
          <form onSubmit={this.onChangeSubmit}>
            <div>{this.onUsernameChange()}</div>
            <div>{this.onPasswordChange()}</div>
            <button type="submit">Login</button>
            {showSubmitError && <p>*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}
export default LoginForm
