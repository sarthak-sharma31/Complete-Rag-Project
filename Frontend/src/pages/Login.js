import React, { useState } from 'react'
import '../css/auth.css'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      })

      const data = await res.json()

      if (!res.ok) {
        // alert(data.error || "Login failed")
        console.log(data.error || "Login failed");
        return
      }

      // ✅ Save token (important)
      localStorage.setItem("token", data.token)

      navigate("/") // or /dashboard

    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="cyber-pattern">
      <div className="auth-shell">

        {/* LEFT SIDE */}
        <div className="auth-left">
          <h1>Document Q&A</h1>
          <p className="auth-tagline">
            Chat with your documents using retrieval-augmented generation.
          </p>

          <div className="auth-points">
            <span>• Upload private documents</span>
            <span>• Ask natural language questions</span>
            <span>• Get grounded, cited answers</span>
          </div>

          <div className="auth-note">
            Built for focus. Designed for clarity.
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="auth-right">
          <h2>Sign in</h2>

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

          <button onClick={handleSubmit}>Continue</button>

          <p className="auth-switch">
            Don’t have an account?{" "}
            <span onClick={() => navigate('/signup')}>Sign up</span>
          </p>
        </div>

      </div>
    </div>
  )
}