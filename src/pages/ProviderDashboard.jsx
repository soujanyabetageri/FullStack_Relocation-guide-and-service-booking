
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import '../App.css'

const API_URL = 'https://fullstack-relocation-guide-and-service-booking.onrender.com/api/listings'

const serviceOptions = {
  Food: [
    'Restaurants & Cafes',
    'Tiffin Services',
    'Grocery Stores'
  ],
  Accommodation: [
    'PG & Hostels',
    'Rental Apartments',
    'Family Accommodation'
  ]
}

function ProviderDashboard({ onLogout }) {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const token = localStorage.getItem('token')

  const [activeMenu, setActiveMenu] = useState('Dashboard')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [listings, setListings] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    serviceType: '',
    type: '',
    address: '',
    city: '',
    price: '',
    description: '',
    contact: '',
    facilities: ''
  })

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }

  // FETCH PROVIDER LISTINGS
  const fetchListings = async () => {
    try {
      const response = await fetch(`${API_URL}/my-listings`, {
        headers
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch listings')
      }

      setListings(data)
    } catch (error) {
      alert(error.message)
    }
  }

  useEffect(() => {
    fetchListings()
  }, [])

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  // HANDLE FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: name === 'contact'
        ? value.replace(/\D/g, '').slice(0, 10)
        : value
    })
  }

  // VALIDATE MOBILE NUMBER
  const validateContact = () => {
    if (!/^[6-9]\d{9}$/.test(formData.contact)) {
      alert('Please enter a valid 10-digit mobile number.')
      return false
    }

    return true
  }

  const resetForm = () => {
    setFormData({
      name: '',
      serviceType: '',
      type: '',
      address: '',
      city: '',
      price: '',
      description: '',
      contact: '',
      facilities: ''
    })

    setSelectedCategory('')
    setEditingId(null)
  }

  // ADD LISTING
  const handleAddListing = async (e) => {
    e.preventDefault()

    if (!validateContact()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          ...formData,
          category: selectedCategory
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add listing')
      }

      alert('Listing added successfully!')
      resetForm()
      await fetchListings()
      setActiveMenu('My Listings')
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  // SELECT LISTING FOR UPDATE
  const handleEdit = (listing) => {
    setFormData({
      name: listing.name || '',
      serviceType: listing.serviceType || '',
      type: listing.type || '',
      address: listing.address || '',
      city: listing.city || '',
      price: listing.price || '',
      description: listing.description || '',
      contact: listing.contact || '',
      facilities: listing.facilities || ''
    })

    setSelectedCategory(listing.category)
    setEditingId(listing._id)
    setActiveMenu('Update Listings')
  }

  // UPDATE LISTING
  const handleUpdateListing = async (e) => {
    e.preventDefault()

    if (!validateContact()) {
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          ...formData,
          category: selectedCategory
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update listing')
      }

      alert('Listing updated successfully!')
      resetForm()
      await fetchListings()
      setActiveMenu('My Listings')
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  // DELETE LISTING
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete listing')
      }

      alert('Listing deleted successfully!')
      await fetchListings()
    } catch (error) {
      alert(error.message)
    }
  }

  // LISTING FORM
  const renderListingForm = (isUpdate = false) => (
    <form
      className="provider-listing-form"
      onSubmit={isUpdate ? handleUpdateListing : handleAddListing}
    >
      <h3>
        {isUpdate ? 'Update Listing' : `Add ${selectedCategory} Listing`}
      </h3>

      <label>
        {selectedCategory === 'Food'
          ? 'Restaurant / Mess Name'
          : 'PG / Hostel Name'}
      </label>

      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Service Category</label>

      <select
        name="serviceType"
        value={formData.serviceType}
        onChange={handleChange}
        required
      >
        <option value="">Select Service Category</option>

        {(serviceOptions[selectedCategory] || []).map((service) => (
          <option key={service} value={service}>
            {service}
          </option>
        ))}
      </select>

      <label>
        {selectedCategory === 'Food'
          ? 'Food Type'
          : 'Accommodation Type'}
      </label>

      <input
        name="type"
        value={formData.type}
        onChange={handleChange}
        placeholder={
          selectedCategory === 'Food'
            ? 'Veg / Non-Veg / Both'
            : 'PG / Hostel / Room'
        }
        required
      />

      <label>Address</label>

      <input
        name="address"
        value={formData.address}
        onChange={handleChange}
        required
      />

      <label>City</label>

      <input
        name="city"
        value={formData.city}
        onChange={handleChange}
        required
      />

      <label>
        {selectedCategory === 'Food'
          ? 'Price Range'
          : 'Monthly Rent'}
      </label>

      <input
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      {selectedCategory === 'Accommodation' && (
        <>
          <label>Facilities</label>

          <input
            name="facilities"
            value={formData.facilities}
            onChange={handleChange}
            placeholder="Wi-Fi, food, laundry..."
          />
        </>
      )}

      <label>Description</label>

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        rows="4"
      />

      <label>Contact Number</label>

      <input
        name="contact"
        type="tel"
        inputMode="numeric"
        maxLength={10}
        placeholder="Enter 10-digit mobile number"
        value={formData.contact}
        onChange={handleChange}
        required
      />

      <button
        type="submit"
        className="explore-btn"
        disabled={loading}
      >
        {loading
          ? 'Please wait...'
          : isUpdate
            ? 'Save Changes'
            : 'Add Listing'}
      </button>

      {isUpdate && (
        <button
          type="button"
          onClick={() => {
            resetForm()
            setActiveMenu('My Listings')
          }}
        >
          Cancel
        </button>
      )}
    </form>
  )

  // LISTING CARDS
  const renderListings = (showActions = true) => (
    listings.length === 0 ? (
      <p>No listings added yet.</p>
    ) : (
      <div className="provider-listings">
        {listings.map((listing) => (
          <div className="provider-listing-card" key={listing._id}>
            <h3>{listing.name}</h3>

            <p>
              <strong>Category:</strong> {listing.category}
            </p>

            <p>
              <strong>Service Category:</strong> {listing.serviceType}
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
              <strong>Description:</strong> {listing.description}
            </p>

            <p>
              <strong>Contact:</strong> {listing.contact}
            </p>

            {listing.facilities && (
              <p>
                <strong>Facilities:</strong> {listing.facilities}
              </p>
            )}

            {showActions && (
              <>
                <button onClick={() => handleEdit(listing)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(listing._id)}>
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    )
  )

  return (
    <main className="homepage provider-dashboard">

      <aside className="provider-sidebar">
        <Link to="/" className="logo">
          CityCompass<span>.</span>
        </Link>

        <p className="provider-menu-title">PROVIDER MENU</p>

        {[
          'Dashboard',
          'Add Listing',
          'My Listings',
          'Update Listings'
        ].map((item) => (
          <button
            key={item}
            className={
              activeMenu === item
                ? 'provider-menu-item active'
                : 'provider-menu-item'
            }
            onClick={() => {
              if (item === 'Add Listing') {
                resetForm()
              }

              if (item === 'Update Listings') {
                resetForm()
              }

              setActiveMenu(item)
            }}
          >
            {item}
          </button>
        ))}

        {/* RECEIVED ENQUIRIES LINK */}
        <button
          className="provider-menu-item"
          onClick={() => navigate('/provider-enquiries')}
        >
          Received Enquiries
        </button>

        <button
          className="provider-menu-item logout-menu"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <section className="provider-main">

        <div className="provider-topbar">
          <span>Provider Portal</span>
          <span>{user.fullName || 'Provider'}</span>
        </div>

        <div className="provider-content">

          {activeMenu === 'Dashboard' && (
            <>
              <p className="eyebrow">PROVIDER DASHBOARD</p>

              <h2>
                Welcome, <span>{user.fullName || 'Provider'}!</span>
              </h2>

              <p>Manage your Food and Accommodation services.</p>

              <div className="provider-cards">
                <button
                  className="provider-card"
                  onClick={() => {
                    resetForm()
                    setActiveMenu('Add Listing')
                  }}
                >
                  <h3>+ Add New Listing</h3>
                  <p>Add Food or Accommodation services.</p>
                </button>

                <button
                  className="provider-card"
                  onClick={() => setActiveMenu('My Listings')}
                >
                  <h3>My Listings</h3>
                  <p>View and manage your existing services.</p>
                </button>
              </div>
            </>
          )}

          {activeMenu === 'Add Listing' && (
            <>
              <p className="eyebrow">ADD LISTING</p>
              <h2>Choose a Category</h2>

              {!selectedCategory ? (
                <div className="provider-cards">
                  <button
                    className="provider-card"
                    onClick={() => setSelectedCategory('Food')}
                  >
                    <h3>Food</h3>
                    <p>Add restaurant or mess details.</p>
                  </button>

                  <button
                    className="provider-card"
                    onClick={() => setSelectedCategory('Accommodation')}
                  >
                    <h3>Accommodation</h3>
                    <p>Add PG, hostel or room details.</p>
                  </button>
                </div>
              ) : (
                renderListingForm()
              )}
            </>
          )}

          {activeMenu === 'My Listings' && (
            <>
              <p className="eyebrow">MY LISTINGS</p>
              <h2>Your Services</h2>
              {renderListings(true)}
            </>
          )}

          {activeMenu === 'Update Listings' && (
            <>
              <p className="eyebrow">UPDATE LISTINGS</p>
              <h2>Edit Your Services</h2>

              {editingId ? (
                renderListingForm(true)
              ) : (
                listings.length === 0 ? (
                  <p>No listings available to update yet.</p>
                ) : (
                  <div className="provider-listings">
                    {listings.map((listing) => (
                      <div
                        className="provider-listing-card"
                        key={listing._id}
                      >
                        <h3>{listing.name}</h3>

                        <p>
                          {listing.category} – {listing.serviceType} – {listing.city}
                        </p>

                        <button onClick={() => handleEdit(listing)}>
                          Update
                        </button>
                      </div>
                    ))}
                  </div>
                )
              )}
            </>
          )}

        </div>
      </section>
    </main>
  )
}

export default ProviderDashboard
