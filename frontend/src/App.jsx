import { useState } from 'react'
import LoginTest from './Logintest'
import AdminDashboard from './AdminDashboard'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [adminUser, setAdminUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null')
    } catch {
      return null
    }
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const stalls = [
    {
      id: 1,
      name: 'Christmas Gift Shop',
      category: 'Gifts',
      description: 'Discover festive gifts and Christmas decorations.'
    },
    {
      id: 2,
      name: 'Winter Bakery',
      category: 'Food & Drinks',
      description: 'Enjoy fresh pastries and seasonal treats.'
    },
    {
      id: 3,
      name: 'Handmade Crafts',
      category: 'Crafts',
      description: 'Explore unique handmade Christmas products.'
    },
    {
      id: 4,
      name: 'Hot Chocolate Corner',
      category: 'Food & Drinks',
      description: 'Warm up with delicious hot chocolate.'
    },
    {
      id: 5,
      name: 'Christmas Decorations',
      category: 'Gifts',
      description: 'Find beautiful decorations for your home.'
    },
    {
      id: 6,
      name: 'Winter Handmade Gifts',
      category: 'Crafts',
      description: 'Shop for special handmade presents.'
    }
  ]

  const categories = ['All', 'Gifts', 'Food & Drinks', 'Crafts']

  const filteredStalls = stalls.filter((stall) => {
    const keyword = searchTerm.toLowerCase().trim()

    const matchesSearch =
      stall.name.toLowerCase().includes(keyword) ||
      stall.category.toLowerCase().includes(keyword) ||
      stall.description.toLowerCase().includes(keyword)

    const matchesCategory =
      selectedCategory === 'All' ||
      stall.category === selectedCategory

  return matchesSearch && matchesCategory
})


  // Show the admin area only after a successful login.
  if (currentPage === 'admin') {
    if (localStorage.getItem('token') && adminUser) {
      return (
        <AdminDashboard
          user={adminUser}
          onLogout={() => {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            setAdminUser(null)
            setCurrentPage('home')
          }}
          onBackHome={() => setCurrentPage('home')}
        />
      )
    }

    return (
      <div className="admin-login-wrapper">
        <button
          type="button"
          className="admin-back-button"
          onClick={() => setCurrentPage('home')}
        >
          ← Back to Home
        </button>
        <LoginTest
          onLogin={(user) => {
            setAdminUser(user)
            setCurrentPage('admin')
          }}
        />
      </div>
    )
  }

  return (
    <div className="website">

      {/* Navigation */}
      <nav className="navbar">
        <a href=" " className="logo">
          PAISLEY <span>CHRISTMAS MARKETS</span>
        </a >

        <div className="nav-links">
          <a href="#about">About</a >
          <a href="#stalls">Stalls</a >
          <a href="#events">Events</a >
          <a href="#visit">Visit Us</a >
        </div>

        <div className="nav-actions">
          <a href="#traders" className="nav-button">
            Become a Trader
          </a>
          <button
            type="button"
            className="nav-button admin-nav-button"
            onClick={() => setCurrentPage('admin')}
          >
            Admin Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            A WINTER CELEBRATION IN PAISLEY
          </p >

          <h1>
            Experience the
            <br />
            Magic of <span>Christmas.</span>
          </h1>

          <p className="hero-description">
            Discover festive stalls, seasonal treats
            and special events at Paisley Christmas Markets.
          </p >

          <div className="hero-buttons">
            <a href=" " className="primary-button">
              Explore the Market
            </a >

            <a href="#visit" className="secondary-button">
              Plan Your Visit
            </a >

            <a href="#traders" className="secondary-button">
              Apply for a Stall
            </a >
          </div>
        </div>

        <div className="hero-decoration">
          <span>✦</span>
          <p>SEASON OF WONDER</p >
          <span>✦</span>
        </div>
      </header>

      {/* Introduction */}
      <section className="intro" id="about">
        <p className="section-label">WELCOME TO PAISLEY</p >

        <h2>A Little Christmas Magic for Everyone</h2>

        <p>
          Bring friends and family together to enjoy
          a festive atmosphere, discover local traders
          and celebrate the winter season.
        </p >
      </section>

      {/* Stalls Section */}
      <section className="stalls-section" id="stalls">

        <div className="stalls-heading">
          <p className="section-label">EXPLORE OUR MARKET</p >
          <h2>Discover Our Festive Stalls</h2>
          <p>Find unique gifts, delicious food and handmade products.</p >
        </div>

        {/* Search */}
        <div className="stall-search">
          <input
            type="text"
            placeholder="Search for stalls..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? 'active' : ''
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Stall Cards */}
        <div className="stall-grid">

          {filteredStalls.length > 0 ? (

            filteredStalls.map((stall) => (
              <div className="stall-card" key={stall.id}>

                <div className="stall-icon">🎄</div>

                <span className="stall-category">
                  {stall.category}
                </span>

                <h3>{stall.name}</h3>

                <p>{stall.description}</p >

              </div>
            ))

          ) : (

            <p className="no-results">
              No stalls found. Please try another search.
            </p >

          )}

        </div>

      </section>

      {/* Events Section */}
      <section className="events-section" id="events">
        <div className="events-heading">
          <p className="section-label">WHAT'S ON</p >
          <h2>Christmas Events</h2>
          <p>
            Enjoy festive entertainment and special activities
            throughout the Christmas season.
          </p >
        </div>

        <div className="events-grid">
          <div className="event-card">
            <span>🎶</span>
            <h3>Christmas Music</h3>
            <p>Enjoy festive music and seasonal performances at the Christmas market.</p >
            <small>Throughout the season</small>
          </div>

          <div className="event-card">
            <span>🎅</span>
            <h3>Meet Santa</h3>
            <p>Bring your family and enjoy a special Christmas experience.</p >
            <small>Selected dates</small>
          </div>

          <div className="event-card">
            <span>✨</span>
            <h3>Christmas Lights</h3>
            <p>Experience the beautiful festive atmosphere and Christmas decorations.</p >
            <small>Throughout the season</small>
          </div>
       </div>
      </section>

      {/* Trader Application Section */}
      <section className="trader-section" id="traders">

        <div className="trader-heading">
          <p className="section-label">JOIN OUR MARKET</p >
          <h2>Become a Christmas Market Trader</h2>
          <p>
            Interested in joining our Christmas market?
            Complete the application form below.
          </p >
        </div>

        <form
          className="trader-form"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Demo application submitted successfully!')
          }}
        >

          <div className="form-group">
            <label>Business Name</label>
            <input
              type="text"
              placeholder="Enter your business name"
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <label>Product Category</label>
            <select required defaultValue="">
              <option value="" disabled>Select a category</option>
              <option value="Food & Drinks">Food & Drinks</option>
              <option value="Gifts">Gifts</option>
              <option value="Crafts">Crafts</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Business Description</label>
            <textarea
              placeholder="Tell us about your products..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-button">
            Submit Application
          </button>

        </form>

      </section>

      {/* Visit Section */}
      <section className="visit-section" id="visit">

        <div className="visit-heading">
          <p className="section-label">PLAN YOUR VISIT</p >
          <h2>Everything You Need to Know</h2>
          <p>
            Plan your visit and enjoy a wonderful Christmas
            experience at Paisley Christmas Markets.
          </p >
        </div>

        <div className="visit-grid">

          <div className="visit-card">
            <span>📍</span>
            <h3>Market Location</h3>
            <p>Paisley Town Centre, Paisley, Scotland.</p >
          </div>

          <div className="visit-card">
            <span>🕒</span>
            <h3>Opening Hours</h3>
            <p>Opening dates and times will be announced soon.</p >
          </div>

          <div className="visit-card">
            <span>🚌</span>
            <h3>Getting Here</h3>
            <p>Visitors can plan their journey using local public transport.</p >
          </div>

          <div className="visit-card">
            <span>ℹ️</span>
            <h3>Visitor Information</h3>
            <p>Check event updates and visitor information before your visit.</p >
         </div>

       </div>

     </section>

      {/* Footer */}
      <footer className="footer">
        <h3>PAISLEY CHRISTMAS MARKETS</h3>
        <p>A little festive magic for everyone.</p >
        <p>© 2026 Paisley Christmas Markets</p >
      </footer>

    </div>
  )
}

export default App