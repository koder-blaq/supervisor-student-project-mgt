import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SupervisorLogin = () => {
    const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    // Send login request to backend
    const res = await fetch('http://localhost:5000/api/supervisors/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      alert('Login successful!');
      localStorage.setItem('supervisor', JSON.stringify(data.supervisor));
      window.location.href = '/supervisor-dashboard'; // redirect
    } else {
      alert(`Login failed: ${data.error}`);
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('Something went wrong. Please try again.');
  }
};


  return (
    <div className="auth-wrapper login-mode">
      <div className="auth-left">
        <h2>Supervisor Login</h2>
        <p>Enter your credentials to continue</p>
      </div>

      <div className="auth-right">
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <label>Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} required />

          <label>Password</label>
          <input type="password" name="password" value={form.password} onChange={handleChange} required />

          <button type="submit" className="btn-main">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default SupervisorLogin;
