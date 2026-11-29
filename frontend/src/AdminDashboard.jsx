import { useState } from 'react'
import './AdminDashboard.css'

function AdminDashboard({ user, onLogout, onBackHome }) {
  const [activeSection, setActiveSection] = useState('overview')

  const displayName = user?.name || user?.email || 'Admin User'

  function logout() {
    if (typeof onLogout === 'function') onLogout()
  }

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-icon">🎄</span>
          <div>
            <strong>Paisley Market</strong>
            <small>ADMIN PANEL</small>
          </div>
        </div>

        <nav className="admin-menu">
          <button
            className={activeSection === 'overview' ? 'active' : ''}
            onClick={() => setActiveSection('overview')}
          >
            <span>▦</span> Dashboard
          </button>
          <button
            className={activeSection === 'stalls' ? 'active' : ''}
            onClick={() => setActiveSection('stalls')}
          >
            <span>▤</span> Manage Stalls
          </button>
          <button
            className={activeSection === 'events' ? 'active' : ''}
            onClick={() => setActiveSection('events')}
          >
            <span>▣</span> Manage Events
          </button>
          <button
            className={activeSection === 'applications' ? 'active' : ''}
            onClick={() => setActiveSection('applications')}
          >
            <span>✉</span> Applications
          </button>
        </nav>

        <div className="admin-sidebar-bottom">
          <button onClick={onBackHome}>← View public website</button>
          <button className="admin-logout-button" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="admin-content">
        <header className="admin-header">
          <div>
            <p>PAISLEY CHRISTMAS MARKETS / ADMINISTRATION</p>
            <h1>
              {activeSection === 'overview' && 'Dashboard'}
              {activeSection === 'stalls' && 'Manage Stalls'}
              {activeSection === 'events' && 'Manage Events'}
              {activeSection === 'applications' && 'Trader Applications'}
            </h1>
          </div>
          <div className="admin-user">
            <span className="admin-avatar">A</span>
            <div>
              <strong>{displayName}</strong>
            </div>
          </div>
        </header>

        {activeSection === 'overview' && (
          <>
            <section className="admin-welcome">
              <div>
                <p className="admin-kicker">WELCOME BACK</p>
                <h2>Hello, {displayName}!</h2>
                <p>You are now signed in to the Paisley Christmas Markets admin area.</p>
              </div>
              <span className="admin-welcome-decoration">✦</span>
            </section>

            <section className="admin-summary-grid">
              <article className="admin-summary-card">
                <span className="admin-summary-icon">🏪</span>
                <div>
                  <small>Stall management</small>
                  <h3>Manage Stalls</h3>
                  <p>View and maintain market stall records.</p>
                </div>
                <button onClick={() => setActiveSection('stalls')}>Open →</button>
              </article>

              <article className="admin-summary-card">
                <span className="admin-summary-icon">📅</span>
                <div>
                  <small>Event management</small>
                  <h3>Manage Events</h3>
                  <p>View and maintain Christmas events.</p>
                </div>
                <button onClick={() => setActiveSection('events')}>Open →</button>
              </article>

              <article className="admin-summary-card">
                <span className="admin-summary-icon">📩</span>
                <div>
                  <small>Trader management</small>
                  <h3>Applications</h3>
                  <p>Review trader application records.</p>
                </div>
                <button onClick={() => setActiveSection('applications')}>Open →</button>
              </article>
            </section>

            <section className="admin-info-panel">
              <h2>Admin access</h2>
              <p>
                Your login has been accepted. Use the menu to open the management
                sections. Data editing will be connected to the matching backend
                endpoints once their exact routes and request formats are confirmed.
              </p>
            </section>
          </>
        )}

        {activeSection === 'stalls' && (
          <section className="admin-info-panel">
            <h2>Manage Stalls</h2>
            <p>
              This section is ready for the stalls CRUD interface. It must be
              connected to the exact GET, POST, PUT/PATCH and DELETE routes in
              your backend before records can safely be changed.
            </p>
          </section>
        )}

        {activeSection === 'events' && (
          <section className="admin-info-panel">
            <h2>Manage Events</h2>
            <p>
              This section is ready for the events CRUD interface. It must be
              connected to the exact backend routes and database field names.
            </p>
          </section>
        )}

        {activeSection === 'applications' && (
          <section className="admin-info-panel">
            <h2>Trader Applications</h2>
            <p>
              This section is ready for the applications list and review tools.
              The exact backend route and application status fields need to be
              matched before displaying or updating records.
            </p>
          </section>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
