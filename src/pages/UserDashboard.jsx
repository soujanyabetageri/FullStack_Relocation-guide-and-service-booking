
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import '../App.css'

const API_URL = 'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/listings'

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

  // LOGOUT
  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  // CREATE URL SLUG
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

          <Link to="/cities">Explore Cities</Link>

          <button
            className="signin-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </nav>

      </header>

      {/* DASHBOARD LAYOUT */}

      <section className="city-dashboard">

        {/* LEFT SIDEBAR */}

        <aside className="city-sidebar">

          <p className="eyebrow">MY ACCOUNT</p>

          <h3>Dashboard</h3>

          <nav className="category-menu">

            <Link
              to="/user-dashboard"
              className="category-link active"
            >
              Dashboard
              <span>→</span>
            </Link>

            <Link
              to="/my-favourites"
              className="category-link"
            >
              My Favourites
              <span>→</span>
            </Link>

            <Link
              to="/my-enquiries"
              className="category-link"
            >
              My Enquiries
              <span>→</span>
            </Link>

            <Link
              to="/user-profile"
              className="category-link"
            >
              My Profile
              <span>→</span>
            </Link>

          </nav>

        </aside>

        {/* RIGHT CONTENT */}

        <div
          className="city-content"
          style={{
            minWidth: 0,
            padding: '15px 20px'
          }}
        >

          {/* WELCOME SECTION */}

          <p className="eyebrow">USER DASHBOARD</p>

          <h2>
            Welcome, <span>{user.fullName || 'User'}!</span>
          </h2>

          <p style={{ lineHeight: '1.8', marginBottom: '10px' }}>
            Discover cities and explore the services available
            around you. Find accommodation, food and essential
            services with CityCompass.
          </p>

          <div style={{ marginTop: '20px', marginBottom: '35px' }}>

            <Link
              to="/cities"
              className="explore-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                marginTop: '10px',
                padding: '13px 24px',
                textDecoration: 'none',
                lineHeight: '1.5',
                whiteSpace: 'nowrap'
              }}
            >
              Explore Cities →
            </Link>

          </div>

          {/* RECENTLY ADDED SERVICES */}

          <section style={{ marginTop: '40px' }}>

            <p className="eyebrow">
              DISCOVER LOCAL SERVICES
            </p>

            <h2>
              Recently Added <span>Services.</span>
            </h2>

            <p style={{ lineHeight: '1.8', marginBottom: '25px' }}>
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
                    style={{ marginBottom: '25px' }}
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

                    <div style={{ marginTop: '20px' }}>

                      <Link
                        to={`/city/${createSlug(listing.city)}/${createSlug(listing.category)}/${createSlug(listing.serviceType)}`}
                        className="explore-btn"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                          padding: '12px 22px',
                          textDecoration: 'none',
                          lineHeight: '1.5',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        Explore Service →
                      </Link>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </section>

        </div>

      </section>

    </main>
  )
}

export default UserDashboard
