
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function ProviderEnquiries() {
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [replies, setReplies] = useState({})
  const [sending, setSending] = useState('')

  const token = localStorage.getItem('token')

  const fetchEnquiries = async () => {
    try {
      const response = await fetch(
        'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/enquiries/provider',
        {
          headers: {
            Authorization: `Bearer ${token}`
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

  useEffect(() => {
    fetchEnquiries()
  }, [])

  const handleReply = async (enquiryId) => {
    const reply = replies[enquiryId]?.trim()

    if (!reply) {
      alert('Please enter your reply.')
      return
    }

    setSending(enquiryId)

    try {
      const response = await fetch(
        `http://https://fullstack-relocation-guide-and-service-booking.onrender.com/api/enquiries/${enquiryId}/reply`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ reply })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send reply.')
      }

      alert('Reply sent successfully!')
      setReplies((previous) => ({
        ...previous,
        [enquiryId]: ''
      }))

      await fetchEnquiries()
    } catch (error) {
      alert(error.message)
    } finally {
      setSending('')
    }
  }

  return (
    <main className="homepage">
      <header className="navbar">
        <Link to="/" className="logo">
          CityCompass<span>.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/provider-dashboard">Dashboard</Link>
          <Link to="/cities">Explore Cities</Link>
        </nav>
      </header>

      <section style={{ padding: '50px 7%' }}>
        <p className="eyebrow">CUSTOMER COMMUNICATION</p>
        <h2>Received <span>Enquiries.</span></h2>
        <p>View questions from users and respond to them.</p>

        {loading ? (
          <p>Loading enquiries...</p>
        ) : enquiries.length === 0 ? (
          <div style={{ marginTop: '35px' }}>
            <h3>No enquiries received yet.</h3>
            <p>New user enquiries will appear here.</p>
          </div>
        ) : (
          <div style={{ marginTop: '35px' }}>
            {enquiries.map((item) => (
              <div
                className="city-card"
                key={item._id}
                style={{
                  padding: '25px',
                  marginBottom: '22px'
                }}
              >
                <div className="city-info">
                  <p>Service: {item.listingId?.name || 'Unavailable'}</p>

                  <h3>
                    {item.userId?.fullName || 'User'}
                  </h3>

                  <p>Email: {item.userId?.email || 'Unavailable'}</p>

                  <p>
                    <strong>Message:</strong> {item.message}
                  </p>

                  <p>
                    <strong>Status:</strong> {item.status}
                  </p>

                  <p>
                    <strong>Received:</strong>{' '}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>

                  {item.reply ? (
                    <div style={{
                      background: '#f4eedf',
                      padding: '15px',
                      borderRadius: '8px',
                      marginTop: '15px'
                    }}>
                      <strong>Your reply:</strong>
                      <p>{item.reply}</p>
                    </div>
                  ) : (
                    <div style={{ marginTop: '20px' }}>
                      <label>Write your reply</label>

                      <textarea
                        rows="3"
                        value={replies[item._id] || ''}
                        onChange={(e) =>
                          setReplies((previous) => ({
                            ...previous,
                            [item._id]: e.target.value
                          }))
                        }
                        placeholder="Type your response..."
                        style={{
                          width: '100%',
                          padding: '12px',
                          marginTop: '10px',
                          boxSizing: 'border-box',
                          border: '1px solid #ded8ca',
                          borderRadius: '7px',
                          fontFamily: 'inherit'
                        }}
                      />

                      <button
                        className="explore-btn"
                        onClick={() => handleReply(item._id)}
                        disabled={sending === item._id}
                      >
                        {sending === item._id
                          ? 'Sending...'
                          : 'Send Reply'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default ProviderEnquiries
