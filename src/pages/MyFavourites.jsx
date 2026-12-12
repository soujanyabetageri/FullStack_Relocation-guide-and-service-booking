
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function MyFavourites() {
  const [favourites, setFavourites] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchFavourites = async () => {
    try {
      const response = await fetch('https://fullstack-relocation-guide-and-service-booking.onrender.com/api/favourites', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load favourites.')
      }

      setFavourites(data)
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFavourites()
  }, [])

  const removeFavourite = async (listingId) => {
    try {
      const response = await fetch(
        `https://fullstack-relocation-guide-and-service-booking.onrender.com/api/favourites/${listingId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to remove favourite.')
      }

      setFavourites((previous) =>
        previous.filter((item) => item.listingId?._id !== listingId)
      )

      alert('Removed from favourites!')
    } catch (error) {
      alert(error.message)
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

        <p className="eyebrow">YOUR SAVED PLACES</p>

        <h2>
          My <span>Favourites.</span>
        </h2>

        <p>All the services you have saved in one place.</p>

        {loading ? (
          <p>Loading favourites...</p>
        ) : favourites.length === 0 ? (

          <div style={{ marginTop: '35px' }}>
            <h3>No favourites yet.</h3>
            <p>Explore services and save the ones you like.</p>
            <Link to="/cities" className="explore-btn">
              Explore Cities →
            </Link>
          </div>

        ) : (

          <div className="city-grid" style={{ marginTop: '35px' }}>

            {favourites.map((item) => {
              const listing = item.listingId

              if (!listing) return null

              return (
                <div className="city-card" key={item._id}>

                  <div className="city-info">

                    <p>{listing.category}</p>

                    <h3>{listing.name}</h3>

                    <p>{listing.serviceType}</p>

                    <p>{listing.city}</p>

                    <p>{listing.address}</p>

                    <p>{listing.price}</p>

                    <button
                      className="explore-btn"
                      onClick={() => removeFavourite(listing._id)}
                      style={{ marginTop: '15px' }}
                    >
                      Remove Favourite
                    </button>

                  </div>

                </div>
              )
            })}

          </div>

        )}

      </section>

    </main>
  )
}

export default MyFavourites
