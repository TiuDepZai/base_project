// TTAPS/taskmanager/frontend/src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosConfig';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    general: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const validate = (data) => {
    const e = { name: '', email: '', password: '', role: '' };

    if (!data.name.trim()) e.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = 'Please enter a valid email';
    if (data.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (!/\d/.test(data.password)) e.password = e.password || 'Password must contain at least one number';

    return Object.fromEntries(Object.entries(e).filter(([, v]) => v));
  };

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({ name: '', email: '', password: '', general: '' });

    const fieldErrors = validate(formData);
    if (Object.keys(fieldErrors).length) {
      setErrors((prev) => ({ ...prev, ...fieldErrors }));
      return;
    }

    setLoading(true);
    try {
      const resp = await axiosInstance.post('/api/auth/register', {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });
      // Auto-login then go to /home so greeting shows the user's name and role
      login(resp.data);
      navigate('/employee');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed. Please try again.';
      if (/email.+exist/i.test(msg) || /duplicate/i.test(msg)) {
        setErrors((prev) => ({ ...prev, email: 'Email already exists' }));
      } else if (/password/i.test(msg)) {
        setErrors((prev) => ({ ...prev, password: msg }));
      } else if (/invalid email/i.test(msg)) {
        setErrors((prev) => ({ ...prev, email: 'Please enter a valid email' }));
      } else {
        setErrors((prev) => ({ ...prev, general: msg }));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20">
      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded">
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>

        {errors.general ? (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{errors.general}</div>
        ) : null}

        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange('name')}
          className={`w-full mb-1 p-2 border rounded ${errors.name ? 'border-red-500' : ''}`}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <div id="name-error" className="mb-3 text-sm text-red-600">{errors.name}</div>
        )}

        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange('email')}
          className={`w-full mb-1 p-2 border rounded ${errors.email ? 'border-red-500' : ''}`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <div id="email-error" className="mb-3 text-sm text-red-600">{errors.email}</div>
        )}


        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange('password')}
          className={`w-full mb-1 p-2 border rounded ${errors.password ? 'border-red-500' : ''}`}
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'password-error' : undefined}
        />
        {errors.password && (
          <div id="password-error" className="mb-3 text-sm text-red-600">{errors.password}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`w-full ${loading ? 'bg-blue-400' : 'bg-green-600'} text-white p-2 rounded`}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default Register;
