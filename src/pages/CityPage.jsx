
import { useParams, Link } from 'react-router-dom'
import '../App.css'

function CityPage() {
  const { cityName } = useParams()

  const city = cityName.charAt(0).toUpperCase() + cityName.slice(1)

  const categories = [
    'Accommodation',
    'Food'
  ]

  return (
    <main className="homepage">

      <header className="navbar">
        <div className="logo">
          CityCompass<span>.</span>
        </div>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/cities">All Cities</Link>
        </nav>
      </header>

      <section className="city-dashboard">

        {/* LEFT SIDEBAR */}

        <aside className="city-sidebar">
          <p className="eyebrow">EXPLORE {city.toUpperCase()}</p>

          <h3>City Guide</h3>

          <nav className="category-menu">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/city/${cityName}/${category.toLowerCase().replace(/\s+/g, '-')}`}
                className="category-link"
              >
                {category}
                <span>→</span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* RIGHT CONTENT */}

        <div className="city-content">
          <p className="eyebrow">YOUR CITY GUIDE</p>

          <h2>
            Welcome to <span>{city}.</span>
          </h2>

          <p>
            Everything you need to settle into your new city.
            Select a category from the menu to explore available
            options and services.
          </p>
        </div>

      </section>

    </main>
  )
}

export default CityPage
