import React, { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:4000/api';

function App() {
  const [form, setForm] = useState({ username: '', password: '', role: 'user' });
  const [token, setToken] = useState(localStorage.getItem('authToken') || '');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (token) {
      fetch(`${API_BASE}/users/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.id) {
            setUser(data);
            setMessage('Authenticated successfully.');
          } else {
            setToken('');
            localStorage.removeItem('authToken');
          }
        })
        .catch(() => {
          setToken('');
          localStorage.removeItem('authToken');
        });
    }
  }, [token]);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (endpoint) => {
    setMessage('');
    const response = await fetch(`${API_BASE}/auth/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    if (response.ok) {
      setToken(data.token);
      localStorage.setItem('authToken', data.token);
      setUser(data.user);
      setMessage(`${endpoint} successful.`);
    } else {
      setMessage(data.message || 'Action failed.');
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('authToken');
    setMessage('Logged out.');
  };

  const fetchAdmin = async () => {
    const response = await fetch(`${API_BASE}/users/admin`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await response.json();
    setMessage(data.message || data.error || 'No response');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Secure User Authentication</h1>
      <p>{message}</p>
      {!user ? (
        <div>
          <h2>Register or Login</h2>
          <label>
            Username
            <input name="username" value={form.username} onChange={handleInput} />
          </label>
          <label>
            Password
            <input type="password" name="password" value={form.password} onChange={handleInput} />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleInput}>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button onClick={() => submit('register')}>Register</button>
          <button onClick={() => submit('login')}>Login</button>
        </div>
      ) : (
        <div>
          <h2>Welcome, {user.username}</h2>
          <p>Role: {user.role}</p>
          <button onClick={logout}>Logout</button>
          <button onClick={fetchAdmin}>Call Admin Route</button>
        </div>
      )}
    </div>
  );
}

export default App;
