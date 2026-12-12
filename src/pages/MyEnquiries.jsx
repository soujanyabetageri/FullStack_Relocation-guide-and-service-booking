
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function MyEnquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const response = await fetch(
          'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/enquiries',
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load enquiries.')
        }

        setEnquiries(data)
      } catch (error) {
        alert(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchEnquiries()
  }, [])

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

        <p className="eyebrow">YOUR COMMUNICATION</p>

        <h2>
          My <span>Enquiries.</span>
        </h2>

        <p>Keep track of the enquiries you have sent to providers.</p>

        {loading ? (
          <p>Loading enquiries...</p>
        ) : enquiries.length === 0 ? (

          <div style={{ marginTop: '35px' }}>
            <h3>No enquiries yet.</h3>
            <p>Explore services and contact providers when you need information.</p>

            <Link to="/cities" className="explore-btn">
              Explore Cities →
            </Link>
          </div>

        ) : (

          <div style={{ marginTop: '35px' }}>

            {enquiries.map((item) => (

              <div
                key={item._id}
                className="city-card"
                style={{
                  marginBottom: '20px',
                  padding: '25px'
                }}
              >

                <div className="city-info">

                  <p>{item.listingId?.category}</p>

                  <h3>
                    {item.listingId?.name || 'Service unavailable'}
                  </h3>

                  <p>
                    City: {item.listingId?.city || 'Not available'}
                  </p>

                  <p>
                    Provider: {item.providerId?.fullName || 'Not available'}
                  </p>

                  <p>
                    Your Message: {item.message}
                  </p>

                  <p>
                    Status: <strong>{item.status}</strong>
                  </p>

                  {item.reply && (
                    <div
                      style={{
                        background: '#f4eedf',
                        padding: '18px',
                        borderRadius: '8px',
                        marginTop: '18px',
                        borderLeft: '4px solid #526b45'
                      }}
                    >
                      <h4 style={{ marginTop: 0 }}>
                        Provider's Reply
                      </h4>

                      <p style={{ marginBottom: 0 }}>
                        {item.reply}
                      </p>
                    </div>
                  )}

                  <p>
                    Sent on: {new Date(item.createdAt).toLocaleDateString()}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  )
}

export default MyEnquiries
