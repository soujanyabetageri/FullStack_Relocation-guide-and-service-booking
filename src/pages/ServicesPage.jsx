
import { useParams, Link } from 'react-router-dom'
import '../App.css'

function ServicesPage() {
  const { cityName, categoryName } = useParams()

  const city = cityName.charAt(0).toUpperCase() + cityName.slice(1)

  const category = categoryName
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())

  const categories = [
    'Accommodation',
    'Food'
  ]

  const serviceOptions = {
    Accommodation: [
      { name: 'PG & Hostels', description: 'Find affordable places to stay.' },
      { name: 'Rental Apartments', description: 'Explore apartments and rental homes.' },
      { name: 'Family Accommodation', description: 'Find suitable homes for families.' }
    ],
    Food: [
      { name: 'Restaurants & Cafes', description: 'Discover nearby dining options.' },
      { name: 'Tiffin Services', description: 'Find daily homemade meal services.' },
      { name: 'Grocery Stores', description: 'Find everyday grocery essentials.' }
    ],
    Transportation: [
      { name: 'Public Transport', description: 'Explore buses and local transport.' },
      { name: 'Cab Services', description: 'Find local cab options.' },
      { name: 'Bike Rentals', description: 'Explore two-wheeler rental options.' }
    ],
    Healthcare: [
      { name: 'Hospitals', description: 'Find hospitals and medical facilities.' },
      { name: 'Clinics', description: 'Explore nearby clinics.' },
      { name: 'Pharmacies', description: 'Find medical stores.' }
    ],
    Education: [
      { name: 'Colleges', description: 'Explore colleges and institutions.' },
      { name: 'Schools', description: 'Find schools in the city.' },
      { name: 'Coaching Centres', description: 'Discover learning and coaching options.' }
    ],
    'Essential Services': [
      { name: 'Banks & ATMs', description: 'Find banking facilities.' },
      { name: 'Salons', description: 'Discover nearby salons.' },
      { name: 'Repair Services', description: 'Find everyday repair services.' }
    ]
  }

  const services = serviceOptions[category] || []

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

        <aside className="city-sidebar">
          <p className="eyebrow">EXPLORE {city.toUpperCase()}</p>
          <h3>City Guide</h3>

          <nav className="category-menu">
            {categories.map((item) => (
              <Link
                key={item}
                to={`/city/${cityName}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                className={`category-link ${category === item ? 'active' : ''}`}
              >
                {item}
                <span>→</span>
              </Link>
            ))}
          </nav>
        </aside>

        <div className="city-content">
          <p className="eyebrow">{city.toUpperCase()} CITY GUIDE</p>

          <h2>
            Explore <span>{category}.</span>
          </h2>

          <p>
            Choose what you are looking for in {city}.
          </p>

          <div className="city-grid">
            {services.map((service) => (
              <div className="city-card" key={service.name}>
                <div className="city-info">
                  <h3>{service.name}</h3>
                  <span>{service.description}</span>

                  <Link
                    to={`/city/${cityName}/${categoryName}/${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="explore-btn"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>
    </main>
  )
}

export default ServicesPage
