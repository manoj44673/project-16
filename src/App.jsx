import React, { useState } from 'react'
import './App.css'

export default function App() {
  const [isLoginView, setIsLoginView] = useState(true);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function switchView() {
    setIsLoginView(!isLoginView);
  }

  return (
    <div className='app'>
      {isLoginView && (
        <div className='login-container'>
          <h2>Sign in with email</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button>Sign In</button>

          <p>
            Don't have an account?
            <label onClick={switchView}>Sign up</label>
          </p>
        </div>
      )}

      {!isLoginView && (
        <div className='login-container'>
          <h2>Register for a new account</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button>Register</button>

          <p>
            If you have an account already
            <label onClick={switchView}>Sign in</label>
          </p>
        </div>
      )}
    </div>
  )
}

