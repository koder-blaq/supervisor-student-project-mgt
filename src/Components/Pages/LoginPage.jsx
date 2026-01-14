import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({});
  const [isLogin, setIsLogin] = useState(true);
  const API_BASE_URL = 'http://localhost:5000/api/students';

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      try {
        const res = await fetch(`${API_BASE_URL}/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            matric: form.matric,
            password: form.password,
            session: form.session,
          }),
        });

       const data = await res.json();

        if (res.ok) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('student', JSON.stringify(data.student));
          alert('Login successful!');
          navigate('/students');
        } else {
          alert(`Login failed: ${data.error}`);
        }
      } catch (error) {
        console.error(error);
      };
    }

    // Registration logic (unchanged)
    const formData = new FormData();
    formData.append('fullName', form.fullName);
    formData.append('email', form.email);
    formData.append('phoneNumber', form.phoneNumber);
    formData.append('department', form.department);
    formData.append('session', form.session);
    formData.append('level', form.level);
    formData.append('password', form.password);
    formData.append('confirmPassword', form.confirmPassword);
    formData.append('matric', form.matric);
    formData.append('image', form.image);

    try {
      const res = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert('Registration successful!');
        setIsLogin(true);
      } else {
        alert(`Registration failed: ${data.error}`);
      }
    } catch (err) {
      console.error('Registration error:', err);
      alert('Something went wrong!');
    }
  };


  const toggleMode = () => setIsLogin(!isLogin);

  return (
    <div className={`login-wrapper ${isLogin ? 'slide-login' : 'slide-register'}`}>
      <div className="login-left">
        <h2>{isLogin ? 'Welcome Back!' : 'Create your\nAccount'}</h2>
        <p>{isLogin ? 'Login to continue managing projects.' : 'Manage your projects\nand Collaborate efficiently!'}</p>
        <button className="switch-btn" onClick={toggleMode}>
          {isLogin ? 'New here? Register' : 'Already Registered? Login'}
        </button>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>{isLogin ? 'Student Login' : 'Student Registration'}</h2>

          {!isLogin && (
            <>
              <label htmlFor="fullName">Full Name</label>
              <input type="text" name="fullName" placeholder="Full Name" id="fullName" onChange={handleChange} required />

              <label htmlFor="matric">Matric Number</label>
              <input type="text" name="matric" placeholder="Matric Number" id="matric" onChange={handleChange} required />

              <label htmlFor="email">Email</label>
              <input type="email" name="email" placeholder="Email" id="email" onChange={handleChange} required autoComplete="email"/>

              <label htmlFor="phoneNumber">Phone Number</label>
              <input type="tel" name="phoneNumber" placeholder="Phone Number" id="phoneNumber" onChange={handleChange} required />

              <label htmlFor="department">Department</label>
              <select name="department" id="department" onChange={handleChange} required>
                <option value="">Select Department</option>
                <option value="CS">Computer Science</option>
                <option value="IT">Information Tech</option>
              </select>

              <label htmlFor="session">Session</label>
              <select name="session" id="session" onChange={handleChange} required>
                <option value="">Select Session</option>
                <option value="2025/2026">2025/2026</option>
                <option value="2024/2025">2024/2025</option>
                <option value="2023/2024">2023/2024</option>
                <option value="2022/2023">2022/2023</option>
              </select>

              <label htmlFor="level">Level</label>
              <select name="level"  id="level" onChange={handleChange} required>
                <option value="">Select Level</option>
                <option value="ND 1">ND 1</option>
                <option value="ND 2">ND 2</option>
                <option value="ND 3">ND 3</option>
                <option value="HND 1">HND 1</option>
                <option value="HND 2">HND 2</option>
              </select>

              <label htmlFor="profilePhoto">Upload Profile Photo</label>
              <input type="file" name="image" id="profilePhoto" accept="image/*" onChange={handleChange} required />

              <label htmlFor="password">Password</label>
              <input type="password" name="password" placeholder="Password" id="password" onChange={handleChange} required />

              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" name="confirmPassword" placeholder="Confirm Password" id="confirmPassword" onChange={handleChange} required />

              {/* <div className="terms">
                <input type="checkbox" name="terms" onChange={handleChange} required /> <label>I accept Terms & Conditions</label>
              </div> */}
            </>
          )}

          {isLogin && (
            <>
              <label htmlFor="matric">Matric Number</label>
              <input type="text" name="matric" placeholder="Matric Number" onChange={handleChange} required />

              <label htmlFor="password">Password</label>
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

              <label htmlFor="session">Session</label>
              <select name="session" onChange={handleChange} required>
                <option value="">Select Session</option>
                <option value="2021/2022">2021/2022</option>
                <option value="2022/2023">2022/2023</option>
                <option value="2023/2024">2023/2024</option>
              </select>
            </>
          )}

          <button type="submit" className="btn-main">{isLogin ? 'Login' : 'Register →'}</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;