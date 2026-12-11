function MyRegistrations({
  registrations = [],
  onCancelRegistration = () => {},
  onExploreEvents = () => {},
}) {
  if (registrations.length === 0) {
    return (
      <section className="registrations-empty">
        <div className="registrations-empty-mark" aria-hidden="true">
          <span>✦</span>
        </div>
        <h2>Your next great experience is waiting</h2>
        <p>You haven’t registered for any events yet. Find something you’ll love.</p>
        <button
          className="registration-primary-button"
          type="button"
          onClick={onExploreEvents}
        >
          Explore Events
        </button>
      </section>
    )
  }

  return (
    <section className="registrations-page" aria-labelledby="registrations-title">
      <div className="registrations-heading">
        <p className="registration-eyebrow">Your plans</p>
        <h2 id="registrations-title">My Registrations</h2>
        <p>All your upcoming experiences, together in one place.</p>
      </div>

      <div className="registration-ticket-list">
        {registrations.map((registration, index) => {
          const event = registration.event || registration.eventDetails || registration
          const attendee = registration.attendee || {}
          const eventTitle = event.title || 'Event registration'
          const ticketCount =
            registration.tickets ?? registration.numberOfTickets ?? 1
          const registrationId =
            registration.id ?? registration.registrationId ?? registration
          const key =
            registration.id ??
            registration.registrationId ??
            `${eventTitle}-${registration.email || index}`

          return (
            <article className="registration-ticket" key={key}>
              <div className="registration-ticket-main">
                <div className="registration-ticket-accent" aria-hidden="true" />
                <div className="registration-ticket-info">
                  <p className="registration-ticket-category">
                    {event.category || 'Event'}
                  </p>
                  <h3>{eventTitle}</h3>
                  <dl className="registration-ticket-facts">
                    <div>
                      <dt>Date</dt>
                      <dd>{event.date || 'To be announced'}</dd>
                    </div>
                    <div>
                      <dt>Time</dt>
                      <dd>{event.time || 'To be announced'}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{event.location || 'To be announced'}</dd>
                    </div>
                  </dl>
                </div>
                <div className="registration-attendee">
                  <p className="registration-attendee-heading">Attendee</p>
                  <p>{attendee.name || registration.name || registration.attendeeName || 'Attendee'}</p>
                  {(attendee.email || registration.email) && (
                    <p className="registration-attendee-email">
                      {attendee.email || registration.email}
                    </p>
                  )}
                  <p>
                    {ticketCount} {Number(ticketCount) === 1 ? 'ticket' : 'tickets'}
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
                  onClick={() => onCancelRegistration(registrationId)}
                >
                  Cancel Registration
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default MyRegistrations
