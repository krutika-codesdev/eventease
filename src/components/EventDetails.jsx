function formatEventDate(date) {
  if (!date) {
    return 'To be announced'
  }

  const parsedDate = new Date(`${date}T00:00:00`)
  return Number.isNaN(parsedDate.getTime())
    ? date
    : new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(parsedDate)
}

function EventDetails({
  event = null,
  availability = {
    totalSeats: 0,
    registeredCount: 0,
    availableSeats: 0,
    isFull: false,
  },
  onRegister = () => {},
  onClose = () => {},
  isRegistered = false,
}) {
  if (!event) {
    return null
  }

  const totalSeats = Number(availability.totalSeats) || 0
  const availableSeats = Number(availability.availableSeats) || 0
  const availablePercent =
    totalSeats > 0
      ? Math.min(100, Math.max(0, (availableSeats / totalSeats) * 100))
      : 0
  const updates = Array.isArray(event.updates)
    ? event.updates
    : typeof event.updates === 'string'
      ? [event.updates]
      : []

  return (
    <div
      className="event-modal-backdrop"
      onClick={() => onClose()}
      role="presentation"
    >
      <section
        className="event-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="event-modal-title"
        onClick={(clickEvent) => clickEvent.stopPropagation()}
      >
        <button
          className="event-modal-close"
          type="button"
          onClick={() => onClose()}
          aria-label="Close event details"
        >
          ×
        </button>

        <div className="event-modal-content">
          <div className="event-modal-labels">
            {event.featured && (
              <span className="event-featured-badge">Featured</span>
            )}
            <span className="event-category-pill">{event.category || 'Event'}</span>
          </div>
          <h2 id="event-modal-title">{event.title || 'Untitled event'}</h2>

          <dl className="event-modal-facts">
            <div>
              <dt>Date</dt>
              <dd>{formatEventDate(event.date)}</dd>
            </div>
            <div>
              <dt>Venue</dt>
              <dd>{event.venue || 'To be announced'}</dd>
            </div>
            <div>
              <dt>Organizer</dt>
              <dd>{event.organizer || 'To be announced'}</dd>
            </div>
            <div>
              <dt>Registration deadline</dt>
              <dd>{formatEventDate(event.deadline)}</dd>
            </div>
          </dl>

          <div className="event-modal-description">
            <h3>About this event</h3>
            <p>{event.description || 'More event details will be available soon.'}</p>
          </div>

          {event.updates && (
            <aside className="event-updates">
              <h3>Announcements &amp; updates</h3>
              {updates.length > 0 && (
                <ul>
                  {updates.map((update, index) => {
                    const message =
                      typeof update === 'string'
                        ? update
                        : update?.message || update?.text || update?.title

                    return message ? (
                      <li key={`${message}-${index}`}>{message}</li>
                    ) : null
                  })}
                </ul>
              )}
            </aside>
          )}

          <div className="event-detail-availability">
            <div className="event-seat-status-copy">
              <span>Seat availability</span>
              {availability.isFull ? (
                <span className="event-full-badge" role="status">
                  Full
                </span>
              ) : (
                <strong>
                  {availableSeats} of {totalSeats} available
                </strong>
              )}
            </div>
            <div
              className="event-seat-progress"
              role="progressbar"
              aria-label="Available seats"
              aria-valuemin="0"
              aria-valuemax={totalSeats}
              aria-valuenow={availableSeats}
            >
              <span style={{ width: `${availablePercent}%` }} />
            </div>
          </div>

          <button
            className="event-modal-register"
            type="button"
            onClick={() => onRegister()}
            disabled={availability.isFull || isRegistered}
          >
            {availability.isFull
              ? 'Event Full'
              : isRegistered
                ? 'Already Registered'
                : 'Register Now'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default EventDetails
