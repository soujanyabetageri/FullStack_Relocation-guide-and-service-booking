
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import '../App.css'

function ServiceListings() {
  const { cityName, categoryName, serviceName } = useParams()

  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [activeEnquiry, setActiveEnquiry] = useState(null)
  const [messages, setMessages] = useState({})
  const [sendingEnquiry, setSendingEnquiry] = useState(false)

  const city = cityName.charAt(0).toUpperCase() + cityName.slice(1)

  const category = categoryName
    .replace(/-/g, ' ')
    .replace(/\b\w/g, letter => letter.toUpperCase())

  const service = serviceName
    .replace(/-/g, ' ')
    .replace(/\b\w/g, letter => letter.toUpperCase())

  // FETCH LISTINGS
  useEffect(() => {
    const fetchListings = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          `https://fullstack-relocation-guide-and-service-booking.onrender.com/api/listings?category=${encodeURIComponent(category)}&city=${encodeURIComponent(city)}&serviceType=${encodeURIComponent(service)}`
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load listings.')
        }

        setListings(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchListings()
  }, [category, city, service])

  // SAVE TO FAVOURITES
  const handleFavourite = async (listingId) => {
    const token = localStorage.getItem('token')

    if (!token) {
      alert('Please login as a user to save favourites.')
      return
    }

    try {
      const response = await fetch(
        `https://fullstack-relocation-guide-and-service-booking.onrender.com/api/favourites/${listingId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to save favourite.')
      }

      alert('Service added to your favourites!')

    } catch (error) {
      alert(error.message)
    }
  }

  // SEND ENQUIRY
  const handleEnquiry = async (listingId) => {
    const token = localStorage.getItem('token')
    const message = messages[listingId]?.trim()

    if (!token) {
      alert('Please login as a user to send an enquiry.')
      return
    }

    if (!message) {
      alert('Please enter your enquiry message.')
      return
    }

    try {
      setSendingEnquiry(true)

      const response = await fetch(
        'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/enquiries',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            listingId,
            message
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send enquiry.')
      }

      alert('Your enquiry has been sent successfully!')

      setMessages(previous => ({
        ...previous,
        [listingId]: ''
      }))

      setActiveEnquiry(null)

    } catch (error) {
      alert(error.message)
    } finally {
      setSendingEnquiry(false)
    }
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
          <Link to="/cities">All Cities</Link>

          {localStorage.getItem('token') && (
            <Link to="/user-dashboard">Dashboard</Link>
          )}
        </nav>
      </header>

      {/* SERVICE LISTINGS */}

      <section className="city-content">

        <p className="eyebrow">
          {city.toUpperCase()} CITY GUIDE
        </p>

        <h2>
          {service} in <span>{city}.</span>
        </h2>

        <p>
          Explore services available from local providers.
        </p>

        {loading ? (
          <p>Loading listings...</p>
        ) : error ? (
          <p>{error}</p>
        ) : listings.length === 0 ? (
          <p>
            No {service.toLowerCase()} listings are available in {city} yet.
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
                  <strong>Type:</strong> {listing.type}
                </p>

                <p>
                  <strong>Address:</strong> {listing.address}, {listing.city}
                </p>

                <p>
                  <strong>Price:</strong> {listing.price}
                </p>

                <p>
                  <strong>Description:</strong> {listing.description || 'Not provided'}
                </p>

                <p>
                  <strong>Contact:</strong> {listing.contact}
                </p>

                {listing.facilities && (
                  <p>
                    <strong>Facilities:</strong> {listing.facilities}
                  </p>
                )}

                <p>
                  <strong>Provider:</strong> {listing.providerName}
                </p>

                {/* SAVE TO FAVOURITES */}

                <button
                  type="button"
                  className="explore-btn"
                  onClick={() => handleFavourite(listing._id)}
                  style={{ marginTop: '15px', marginRight: '10px' }}
                >
                  ♡ Save to Favourites
                </button>

                {/* SEND ENQUIRY */}

                <button
                  type="button"
                  className="explore-btn"
                  onClick={() => {
                    setActiveEnquiry(
                      activeEnquiry === listing._id ? null : listing._id
                    )
                  }}
                  style={{ marginTop: '15px' }}
                >
                  Send Enquiry
                </button>

                {activeEnquiry === listing._id && (

                  <div style={{ marginTop: '20px' }}>

                    <label>
                      Write your enquiry message
                    </label>

                    <textarea
                      rows="4"
                      maxLength="1000"
                      placeholder="I would like to know more about this service..."
                      value={messages[listing._id] || ''}
                      onChange={(e) =>
                        setMessages(previous => ({
                          ...previous,
                          [listing._id]: e.target.value
                        }))
                      }
                      style={{
                        width: '100%',
                        padding: '12px',
                        marginTop: '10px',
                        borderRadius: '8px',
                        border: '1px solid #ccc',
                        resize: 'vertical'
                      }}
                    />

                    <button
                      type="button"
                      className="explore-btn"
                      disabled={sendingEnquiry}
                      onClick={() => handleEnquiry(listing._id)}
                      style={{ marginTop: '10px' }}
                    >
                      {sendingEnquiry ? 'Sending...' : 'Submit Enquiry'}
                    </button>

                  </div>

                )}

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  )
}

export default ServiceListings
