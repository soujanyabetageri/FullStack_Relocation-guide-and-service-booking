
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'

function Login({ onLogin }) {
  const navigate = useNavigate()

  const [role, setRole] = useState('User')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('https://fullstack-relocation-guide-and-service.onrender.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password,
          role
        })
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      onLogin(data.user)

      alert('Login successful!')

      if (data.user.role === 'User') {
        navigate('/user-dashboard')
      } else if (data.user.role === 'Provider') {
        navigate('/provider-dashboard')
      }

    } catch (error) {
      console.error('Login error:', error)
      alert('Unable to connect to the server.')
    }
  }

  return (
    <main className="homepage">

      <header className="navbar">
        <Link to="/" className="logo">
          CityCompass<span>.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cities">Explore Cities</Link>
        </nav>
      </header>

      <section className="city-dashboard auth-layout">

        <div className="city-content">

          <p className="eyebrow">WELCOME BACK</p>

          <h2>
            Login to <span>CityCompass.</span>
          </h2>

          <p>Select your account type to continue.</p>

          <div className="role-options">
            {['User', 'Provider'].map((item) => (
              <button
                key={item}
                type="button"
                className={role === item ? 'role-btn active' : 'role-btn'}
                onClick={() => setRole(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              maxLength={100}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <div className="password-field">

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                maxLength={64}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>

            </div>

            <button type="submit" className="explore-btn">
              Login as {role}
            </button>

          </form>

          <p className="auth-footer">
            Don't have an account? <Link to="/register">Register</Link>
          </p>

        </div>

      </section>

    </main>
  )
}

export default Login
