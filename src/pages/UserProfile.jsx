
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function UserProfile() {
  const savedUser = JSON.parse(localStorage.getItem('user') || 'null')

  const [fullName, setFullName] = useState(savedUser?.fullName || '')
  const [loading, setLoading] = useState(false)

  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!fullName.trim()) {
      alert('Please enter your name.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/auth/profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          },
          body: JSON.stringify({
            fullName: fullName.trim()
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Profile update failed.')
      }

      const updatedUser = {
        ...savedUser,
        ...data.user
      }

      localStorage.setItem('user', JSON.stringify(updatedUser))

      alert('Profile updated successfully!')

    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="homepage">

      <header className="navbar">
        <Link to="/" className="logo">
          CityCompass<span>.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/user-dashboard">Dashboard</Link>
          <Link to="/cities">Explore Cities</Link>
        </nav>
      </header>

      <section style={{ padding: '50px 7%' }}>

        <p className="eyebrow">YOUR ACCOUNT</p>

        <h2>
          My <span>Profile.</span>
        </h2>

        <div
          className="city-card"
          style={{
            maxWidth: '550px',
            marginTop: '30px',
            padding: '30px'
          }}
        >

          <form className="auth-form" onSubmit={handleUpdate}>

            <label>Full Name</label>

            <input
              type="text"
              value={fullName}
              maxLength={80}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <label>Email Address</label>

            <input
              type="email"
              value={savedUser?.email || ''}
              readOnly
            />

            <label>Account Type</label>

            <input
              type="text"
              value={savedUser?.role || 'User'}
              readOnly
            />

            <button
              type="submit"
              className="explore-btn"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>

          </form>

        </div>

      </section>

    </main>
  )
}

export default UserProfile
