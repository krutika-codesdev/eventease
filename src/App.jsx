import { useMemo, useState } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import EventCard from './components/EventCard'
import EventDetails from './components/EventDetails'
import RegistrationForm from './components/RegistrationForm'
import MyRegistrations from './components/MyRegistrations'

import { events, categories } from './data/events'

import {
  getUpcomingEvents,
  getFeaturedEvents,
  getEventAvailability,
} from './logic/eventDetails'

import { getFilteredEvents } from './logic/eventFilters'

import {
  getRegistrations,
  getStudentRegistrations,
  registerForEvent,
  cancelRegistration,
  isRegistered,
} from './logic/registration'

import './App.css'

function App() {
  const [activeView, setActiveView] = useState('events')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)

  const [studentEmail, setStudentEmail] = useState(
    () => localStorage.getItem('eventease_student_email') || ''
  )

  const [registrations, setRegistrations] = useState(getRegistrations)
  const [registrationError, setRegistrationError] = useState('')
  const [registrationSuccess, setRegistrationSuccess] = useState(false)

  const upcomingEvents = useMemo(
    () => getUpcomingEvents(events),
    []
  )

  const featuredEvents = useMemo(
    () => getFeaturedEvents(upcomingEvents),
    [upcomingEvents]
  )

  const filteredEvents = useMemo(
    () => getFilteredEvents(upcomingEvents, searchTerm, selectedCategory),
    [upcomingEvents, searchTerm, selectedCategory]
  )

  const myRegistrations = useMemo(
    () => getStudentRegistrations(studentEmail),
    [studentEmail, registrations]
  )

  function refreshRegistrations() {
    setRegistrations(getRegistrations())
  }

  function handleHome() {
    setActiveView('events')
    setSelectedEvent(null)
    setShowRegistrationForm(false)
    setRegistrationError('')
    setRegistrationSuccess(false)
  }

  function handleMyRegistrations() {
    let email = studentEmail

    if (!email) {
      email = window.prompt('Enter your registered email address:')

      if (!email || !email.trim()) {
        return
      }

      email = email.trim().toLowerCase()
      setStudentEmail(email)
      localStorage.setItem('eventease_student_email', email)
    }

    setActiveView('registrations')
    setSelectedEvent(null)
    setShowRegistrationForm(false)
  }

  function handleViewDetails(event) {
    setSelectedEvent(event)
    setShowRegistrationForm(false)
    setRegistrationError('')
    setRegistrationSuccess(false)
  }

  function handleRegister() {
    setShowRegistrationForm(true)
    setRegistrationError('')
    setRegistrationSuccess(false)
  }

  function handleRegistrationSubmit(student) {
    const result = registerForEvent(selectedEvent, student)

    if (!result.success) {
      setRegistrationError(result.message)
      return
    }

    const email = student.email.trim().toLowerCase()

    setStudentEmail(email)
    localStorage.setItem('eventease_student_email', email)

    refreshRegistrations()
    setRegistrationError('')
    setRegistrationSuccess(true)
  }

  function handleCloseDetails() {
    setSelectedEvent(null)
    setShowRegistrationForm(false)
    setRegistrationError('')
    setRegistrationSuccess(false)
  }

  function handleCancelRegistration(registrationId) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this registration?'
    )

    if (!confirmed) return

    const cancelled = cancelRegistration(registrationId)

    if (cancelled) {
      refreshRegistrations()
    }
  }

  function getAvailability(event) {
    return getEventAvailability(event, registrations)
  }

  function isStudentRegistered(event) {
    return studentEmail
      ? isRegistered(event.id, studentEmail)
      : false
  }

  return (
    <div className="app-shell">
      <Navbar
        activeView={activeView}
        onHome={handleHome}
        onMyRegistrations={handleMyRegistrations}
        registrationCount={myRegistrations.length}
      />

      <main>
        {activeView === 'events' ? (
          <>
            <Hero
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />

            <div className="events-container">
              {!searchTerm && selectedCategory === 'All' && (
                <section className="featured-section">
                  <div className="section-heading">
                    <p className="section-eyebrow">Handpicked for you</p>
                    <h2>Featured Events</h2>
                  </div>

                  <div className="event-grid">
                    {featuredEvents.map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        availability={getAvailability(event)}
                        onViewDetails={handleViewDetails}
                        isRegistered={isStudentRegistered(event)}
                      />
                    ))}
                  </div>
                </section>
              )}

              <section className="all-events-section">
                <div className="section-heading">
                  <p className="section-eyebrow">Explore and participate</p>
                  <h2>
                    {searchTerm || selectedCategory !== 'All'
                      ? 'Search Results'
                      : 'All Upcoming Events'}
                  </h2>
                  <p>
                    {filteredEvents.length} event
                    {filteredEvents.length !== 1 ? 's' : ''} found
                  </p>
                </div>

                {filteredEvents.length > 0 ? (
                  <div className="event-grid">
                    {filteredEvents.map((event) => (
                      <EventCard
                        key={event.id}
                        event={event}
                        availability={getAvailability(event)}
                        onViewDetails={handleViewDetails}
                        isRegistered={isStudentRegistered(event)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="events-empty">
                    <h3>No events found</h3>
                    <p>
                      Try another search term or select a different category.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm('')
                        setSelectedCategory('All')
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </section>
            </div>
          </>
        ) : (
          <div className="events-container">
            <MyRegistrations
              registrations={myRegistrations}
              onCancelRegistration={handleCancelRegistration}
            />
          </div>
        )}
      </main>

      {selectedEvent && (
        showRegistrationForm ? (
          <div className="event-modal-backdrop">
            <div className="registration-modal">
              <button
                className="event-modal-close"
                type="button"
                onClick={handleCloseDetails}
                aria-label="Close registration"
              >
                ×
              </button>

              <RegistrationForm
                event={selectedEvent}
                onSubmit={handleRegistrationSubmit}
                onCancel={handleCloseDetails}
                error={registrationError}
                isSuccess={registrationSuccess}
              />
            </div>
          </div>
        ) : (
          <EventDetails
            event={selectedEvent}
            availability={getAvailability(selectedEvent)}
            onRegister={handleRegister}
            onClose={handleCloseDetails}
            isRegistered={isStudentRegistered(selectedEvent)}
          />
        )
      )}
    </div>
  )
}

export default App