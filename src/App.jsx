
import ServiceListings from './pages/ServiceListings'
import UserDashboard from './pages/UserDashboard'
import ProviderDashboard from './pages/ProviderDashboard'
import ProviderEnquiries from './pages/ProviderEnquiries'
import Login from './pages/Login'
import Register from './pages/Register'
import ServicesPage from './pages/ServicesPage'
import CityPage from './pages/CityPage'
import AllCities from './pages/AllCities'

import MyFavourites from './pages/MyFavourites'
import MyEnquiries from './pages/MyEnquiries'
import UserProfile from './pages/UserProfile'

import { useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from 'react-router-dom'

import './App.css'
import cityBackground from './assets/city-background.jpeg'


// HOMEPAGE

function HomePage({ loggedInUser, onLogout }) {

  const [search, setSearch] = useState('')

  const dashboardPath =
    loggedInUser?.role === 'User'
      ? '/user-dashboard'
      : '/provider-dashboard'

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

          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>

          {loggedInUser ? (

            <>
              <Link
                to={dashboardPath}
                className="signin-btn"
              >
                Dashboard
              </Link>

              <button
                className="signin-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </>

          ) : (

            <>
              <Link
                to="/register"
                className="register-nav"
              >
                Register
              </Link>

              <Link
                to="/login"
                className="signin-btn"
                style={{ color: 'white' }}
              >
                Sign In
              </Link>
            </>

          )}

        </nav>

      </header>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-left">

          <p className="eyebrow">
            DISCOVER. EXPLORE. BELONG.
          </p>

          <h1>
            Your new
            <br />
            city <span>awaits.</span>
          </h1>

          <p className="description">
            Moving somewhere new? Discover places to live,
            local services and everything you need to make
            a new city feel like home.
          </p>

          <button
            className="explore-btn"
            onClick={() => {
              document.getElementById('explore').scrollIntoView({
                behavior: 'smooth'
              })
            }}
          >
            Start Exploring →
          </button>

          <div className="hero-decoration">
            <span></span>
          </div>

        </div>

        <div className="hero-right">

          <img
            src={cityBackground}
            alt="Modern city neighbourhood"
          />

        </div>

      </section>


      {/* EXPLORE CITIES SECTION */}

      <section className="explore-section" id="explore">

        <div className="section-heading">

          <p className="eyebrow">
            FIND YOUR NEXT DESTINATION
          </p>

          <h2>
            Explore your <span>new city.</span>
          </h2>

          <p>
            Discover places and opportunities in your new city.
          </p>

        </div>


        {/* CITY SEARCH */}

        <div className="city-search">

          <input
            type="text"
            placeholder="Search for a city..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="button">
            Search
          </button>

        </div>


        {/* CITY CARDS */}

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


        {/* VIEW ALL CITIES */}

        <div style={{ textAlign: 'center', marginTop: '40px' }}>

          <Link
            to="/cities"
            className="explore-btn"
            style={{
              display: 'inline-block',
              textDecoration: 'none'
            }}
          >
            View All Cities →
          </Link>

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section className="services-section" id="services">

        <p className="eyebrow">
          EVERYTHING YOU NEED
        </p>

        <h2>
          Settle in with <span>ease.</span>
        </h2>

        <p>
          Find essential services to make your relocation easier.
        </p>

      </section>


      {/* ABOUT SECTION */}

      <section className="about-section" id="about">

        <h2>About CityCompass</h2>

        <p>
          Your companion for making a new city feel like home.
        </p>

      </section>

    </main>
  )
}


// ROLE-BASED ROUTE PROTECTION

function ProtectedRoute({ user, allowedRole, children }) {

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (user.role !== allowedRole) {
    return (
      <Navigate
        to={
          user.role === 'Provider'
            ? '/provider-dashboard'
            : '/user-dashboard'
        }
        replace
      />
    )
  }

  return children
}


// MAIN APP WITH ROUTING

function App() {

  const [loggedInUser, setLoggedInUser] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null')
  })

  const handleLogin = (user) => {
    setLoggedInUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setLoggedInUser(null)
  }

  return (

    <BrowserRouter>

      <Routes>

        {/* HOMEPAGE */}

        <Route
          path="/"
          element={
            <HomePage
              loggedInUser={loggedInUser}
              onLogout={handleLogout}
            />
          }
        />


        {/* PUBLIC ROUTES */}

        <Route
          path="/cities"
          element={<AllCities />}
        />

        <Route
          path="/city/:cityName"
          element={<CityPage />}
        />

        <Route
          path="/city/:cityName/:categoryName"
          element={<ServicesPage />}
        />

        <Route
          path="/city/:cityName/:categoryName/:serviceName"
          element={<ServiceListings />}
        />

        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* USER DASHBOARD */}

        <Route
          path="/user-dashboard"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="User"
            >
              <UserDashboard onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />


        {/* USER FAVOURITES */}

        <Route
          path="/my-favourites"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="User"
            >
              <MyFavourites />
            </ProtectedRoute>
          }
        />


        {/* USER ENQUIRIES */}

        <Route
          path="/my-enquiries"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="User"
            >
              <MyEnquiries />
            </ProtectedRoute>
          }
        />


        {/* USER PROFILE */}

        <Route
          path="/user-profile"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="User"
            >
              <UserProfile />
            </ProtectedRoute>
          }
        />


        {/* PROVIDER DASHBOARD */}

        <Route
          path="/provider-dashboard"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="Provider"
            >
              <ProviderDashboard onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />


        {/* PROVIDER ENQUIRIES */}

        <Route
          path="/provider-enquiries"
          element={
            <ProtectedRoute
              user={loggedInUser}
              allowedRole="Provider"
            >
              <ProviderEnquiries />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App
