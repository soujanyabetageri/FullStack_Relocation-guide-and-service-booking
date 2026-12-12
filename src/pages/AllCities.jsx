
import { Link } from 'react-router-dom'
import { useState } from 'react'
import '../App.css'
import cityBackground from '../assets/city-background.jpeg'

function AllCities() {
  const [search, setSearch] = useState('')

  const cities = [
    {
      name: 'Bengaluru',
      state: 'Karnataka',
      description: 'The city of opportunities'
    },
    {
      name: 'Mysuru',
      state: 'Karnataka',
      description: 'A beautiful city to settle in'
    },
    {
      name: 'Dharwad',
      state: 'Karnataka',
      description: 'A peaceful educational hub'
    },
    {
      name: 'Hubballi',
      state: 'Karnataka',
      description: 'A growing commercial centre'
    }
  ]

  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="homepage">

      <header className="navbar">
        <div className="logo">
          CityCompass<span>.</span>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
        </nav>
      </header>

      <section className="explore-section">

        <div className="section-heading">
          <p className="eyebrow">DISCOVER NEW PLACES</p>

          <h2>
            Explore all <span>cities.</span>
          </h2>

          <p>Find the right city for your next chapter.</p>
        </div>

        <div className="city-search">
          <input
            type="text"
            placeholder="Search for a city..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="button">Search</button>
        </div>

        <div className="city-grid">

          {filteredCities.length > 0 ? (

            filteredCities.map((city) => (

              <div className="city-card" key={city.name}>

                <img
                  src={cityBackground}
                  alt={city.name}
                />

                <div className="city-info">

                  <p>{city.state}</p>

                  <h3>{city.name}</h3>

                  <span>{city.description}</span>

                  <Link
                    to={`/city/${city.name.toLowerCase()}`}
                    className="explore-btn"
                  >
                    Explore City →
                  </Link>

                </div>

              </div>

            ))

          ) : (

            <p className="no-results">
              No cities found. Try another name.
            </p>

          )}

        </div>

      </section>

    </main>
  )
}

export default AllCities
