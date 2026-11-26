
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginSuccess, loginFailed, logout } from './features/auth/authSlice';
import { createMockJwt, decodeJwtPayload } from './utils/jwt';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const { token, user, error } = useSelector((state) => state.auth);
  const decodedClaims = token ? decodeJwtPayload(token) : null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      dispatch(loginFailed('Please enter both username and password.'));
      return;
    }

    const userData = { id: 101, username: username.trim(), role: 'student' };
    const jwtToken = createMockJwt(userData);
    dispatch(loginSuccess({ token: jwtToken, user: userData }));
    setPassword('');
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Redux + JWT Demo</h1>

      {!token ? (
        <form onSubmit={handleLogin} style={{ display: 'grid', gap: 10, maxWidth: 320 }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login & Issue JWT</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      ) : (
        <div>
          <p>
            Logged in as <strong>{user.username}</strong> ({user.role})
          </p>
          <button onClick={() => dispatch(logout())}>Logout</button>

          <h3>Protected Area</h3>
          <p>Welcome! Because a valid JWT exists in Redux state, you can see this content.</p>

          <h3>Decoded JWT Payload</h3>
          <pre>{JSON.stringify(decodedClaims, null, 2)}</pre>
        </div>
      )}

      <h3>Live Redux Auth State</h3>
      <pre>{JSON.stringify({ hasToken: Boolean(token), token, user }, null, 2)}</pre>
    </div>
  );
}

export default App;