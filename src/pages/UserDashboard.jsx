
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import '../App.css'

const API_URL = 'http://localhost:5000/api/listings'

function UserDashboard({ onLogout }) {
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // FETCH AVAILABLE LISTINGS
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch(API_URL)

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load services.')
        }

        setListings(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchListings()
  }, [])

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  const createSlug = (value) => {
    return value.toLowerCase().replace(/\s+/g, '-')
  }

  return (
    <main className="homepage">

      {/* NAVIGATION */}

      <header className="navbar">

        <Link to="/" className="logo">
          CityCompass<span>.</span>
        </Link>

        <nav className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/user-dashboard">Dashboard</Link>

          <Link to="/cities">Explore Cities</Link>

          <button
            className="signin-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </nav>

      </header>

      {/* WELCOME SECTION */}

      <section className="dashboard-layout">

        <div className="city-content">

          <p className="eyebrow">USER DASHBOARD</p>

          <h2>
            Welcome, <span>{user.fullName || 'User'}!</span>
          </h2>

          <p>
            Discover cities and explore the services available
            around you. Find accommodation, food and essential
            services with CityCompass.
          </p>

          <Link to="/cities" className="explore-btn">
            Explore Cities <span>→</span>
          </Link>

        </div>

      </section>

      {/* MY ACCOUNT SECTION */}

      <section className="city-content" style={{ marginTop: '40px' }}>

        <p className="eyebrow">MANAGE YOUR ACCOUNT</p>

        <h2>
          My <span>Account.</span>
        </h2>

        <p>
          Access your saved services, enquiries and personal details.
        </p>

        <div className="city-grid" style={{ marginTop: '25px' }}>

          <div className="city-card">
            <div className="city-info">
              <h3>My Favourites</h3>
              <p>View and manage your saved services.</p>
              <Link to="/my-favourites" className="explore-btn">
                View Favourites →
              </Link>
            </div>
          </div>

          <div className="city-card">
            <div className="city-info">
              <h3>My Enquiries</h3>
              <p>Track the enquiries you have sent to providers.</p>
              <Link to="/my-enquiries" className="explore-btn">
                View Enquiries →
              </Link>
            </div>
          </div>

          <div className="city-card">
            <div className="city-info">
              <h3>My Profile</h3>
              <p>View and update your personal information.</p>
              <Link to="/user-profile" className="explore-btn">
                Manage Profile →
              </Link>
            </div>
          </div>

        </div>

      </section>

      {/* AVAILABLE SERVICES */}

      <section className="city-content" style={{ marginTop: '50px' }}>

        <p className="eyebrow">DISCOVER LOCAL SERVICES</p>

        <h2>
          Recently Added <span>Services.</span>
        </h2>

        <p>
          Explore services added by local providers on CityCompass.
        </p>

        {loading ? (
          <p>Loading available services...</p>
        ) : error ? (
          <p>{error}</p>
        ) : listings.length === 0 ? (
          <p>
            No services are available yet. Please check again later.
          </p>
        ) : (

          <div className="provider-listings">

            {listings.map((listing) => (

              <div
                className="provider-listing-card"
                key={listing._id}
              >

                <h3>{listing.name}</h3>

                <p>
                  <strong>Category:</strong> {listing.category}
                </p>

                <p>
                  <strong>Service:</strong> {listing.serviceType}
                </p>

                <p>
                  <strong>City:</strong> {listing.city}
                </p>

                <p>
                  <strong>Price:</strong> {listing.price}
                </p>

                <p>
                  <strong>Address:</strong> {listing.address}
                </p>

                <Link
                  to={`/city/${createSlug(listing.city)}/${createSlug(listing.category)}/${createSlug(listing.serviceType)}`}
                  className="explore-btn"
                >
                  Explore Service →
                </Link>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  )
}

export default UserDashboard
