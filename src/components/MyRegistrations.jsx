function formatEventDate(date) {
  if (!date) {
    return 'To be announced'
  }

  const parsedDate = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsedDate.getTime())
    ? date
    : new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(parsedDate)
}

function MyRegistrations({
  registrations = [],
  onCancelRegistration = () => {},
}) {
  if (registrations.length === 0) {
    return (
      <section className="registrations-empty">
        <div className="registrations-empty-mark" aria-hidden="true">
          <span>✦</span>
        </div>
        <h2>No registrations yet</h2>
        <p>Your event tickets will appear here once you register.</p>
      </section>
    )
  }

  return (
    <section className="registrations-page" aria-labelledby="registrations-title">
      <div className="registrations-heading">
        <p className="registration-eyebrow">Your plans</p>
        <h2 id="registrations-title">My Registrations</h2>
        <p>Your upcoming events and registration details.</p>
      </div>

      <div className="registration-ticket-list">
        {registrations.map((registration) => (
          <article className="registration-ticket" key={registration.id}>
            <div className="registration-ticket-main">
              <div className="registration-ticket-accent" aria-hidden="true" />
              <div className="registration-ticket-info">
                <span className="event-category-pill">
                  {registration.category || 'Event'}
                </span>
                <h3>{registration.title || 'Event registration'}</h3>
                <dl className="registration-ticket-facts">
                  <div>
                    <dt>Date</dt>
                    <dd>{formatEventDate(registration.date)}</dd>
                  </div>
                  <div>
                    <dt>Venue</dt>
                    <dd>{registration.venue || 'To be announced'}</dd>
                  </div>
                  <div>
                    <dt>Registered</dt>
                    <dd>{registration.registeredAt || 'Date unavailable'}</dd>
                  </div>
                </dl>
              </div>
              <div className="registration-attendee">
                <p className="registration-attendee-heading">Attendee</p>
                <p>{registration.name || 'Name unavailable'}</p>
                <p className="registration-attendee-email">
                  {registration.email || 'Email unavailable'}
                </p>
              </div>
            </div>
            <div className="registration-ticket-footer">
              <span className="registration-ticket-status">
                <span aria-hidden="true">✓</span> Confirmed
              </span>
              <button
                className="registration-cancel-button"
                type="button"
                onClick={() => onCancelRegistration(registration.id)}
              >
                Cancel Registration
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MyRegistrations
