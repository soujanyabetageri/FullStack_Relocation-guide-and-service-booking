import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function Register() {
  const [role, setRole] = useState('User')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match. Please try again.')
      return
    }

    try {
      const response = await fetch('https://fullstack-relocation-guide-and-service-booking.onrender.com/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName,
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

      alert('Registration successful!')

    } catch (error) {
      console.error('Registration error:', error)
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
          <p className="eyebrow">JOIN CITYCOMPASS</p>
          <h2>Create your <span>account.</span></h2>
          <p>Choose how you want to use CityCompass.</p>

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
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              minLength={3}
              maxLength={50}
              pattern="[A-Za-z ]+"
              title="Name should contain only letters and spaces."
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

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

            {role === 'Provider' && (
              <>
                <label>Business / Service Name</label>
                <input
                  type="text"
                  placeholder="Enter business name"
                  minLength={2}
                  maxLength={80}
                  autoComplete="organization"
                  required
                />

                <label>Service Category</label>
                <select required defaultValue="">
                  <option value="" disabled>Select category</option>
                  <option value="PG">PG & Hostels</option>
                  <option value="Hotel">Hotels</option>
                  <option value="Food">Food Services</option>
                </select>
              </>
            )}

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                minLength={8}
                maxLength={64}
                pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}"
                title="Use 8-64 characters with uppercase, lowercase, number and special character."
                autoComplete="new-password"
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

            <label>Confirm Password</label>
            <div className="password-field">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                minLength={8}
                maxLength={64}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <button type="submit" className="explore-btn">
              Register as {role}
            </button>
          </form>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Register