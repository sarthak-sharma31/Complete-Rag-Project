import React, { useState } from 'react'
import '../css/auth.css';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {

    try {
      const res = await fetch("http://127.0.0.1:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password
        })
      })

      const data = await res.json()

      if (!res.ok) {
        console.log(data.error || "Signup failed");
        return
      }

      navigate("/login")

    } catch (err) {
      console.error(err ||  'Server error')
    }
  }


  return (
    <div className="cyber-pattern">
      <div className="auth-shell">

        {/* LEFT SIDE */}
        <div className="auth-left">
          <h1>Create your workspace</h1>

          <p className="auth-tagline">
            Upload documents, ask questions, and get precise answers —
            all grounded in your own data.
          </p>

          <div className="auth-points">
            <span>• Private document indexing</span>
            <span>• Secure embeddings & retrieval</span>
            <span>• Built for research & productivity</span>
          </div>

          <div className="auth-note">
            You’re in control of your data.
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="auth-right">
          <h2>Sign up</h2>

          <input
            type="text"
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>Create account</button>

          <p className="auth-switch">
            Already have an account? <span onClick={() => navigate('/login')}>Sign in</span>
          </p>
        </div>

      </div>
    </div>
  )
}
