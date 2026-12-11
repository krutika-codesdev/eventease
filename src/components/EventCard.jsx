function formatEventDate(date) {
  if (!date) {
    return 'Date to be announced'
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

function EventCard({
  event = {},
  availability = {
    totalSeats: 0,
    registeredCount: 0,
    availableSeats: 0,
    isFull: false,
  },
  onViewDetails = () => {},
  isRegistered = false,
}) {
  const categoryName = String(event.category || '').trim().toLowerCase()
  const visualCategory = categoryName.includes('competition')
    ? 'competition'
    : categoryName.includes('workshop')
      ? 'workshop'
      : categoryName.includes('cultural')
        ? 'cultural'
        : categoryName.includes('college')
          ? 'college-event'
          : 'general'
  const totalSeats = Number(availability.totalSeats) || 0
  const availableSeats = Number(availability.availableSeats) || 0
  const availablePercent =
    totalSeats > 0
      ? Math.min(100, Math.max(0, (availableSeats / totalSeats) * 100))
      : 0

  return (
    <article className="event-card">
      <div className="event-card-media">
        {event.image ? (
          <img
            className="event-card-image"
            src={event.image}
            alt={event.title || 'Event'}
            loading="lazy"
          />
        ) : (
          <div
            className="event-card-placeholder"
            data-category={visualCategory}
            aria-hidden="true"
          >
            <span className="event-placeholder-art" />
          </div>
        )}
        <div className="event-card-visual-labels">
          <span
            className="event-card-category"
            data-category={visualCategory}
          >
            {event.category || 'Event'}
          </span>
          {event.featured && (
            <span className="event-featured-badge">Featured</span>
          )}
        </div>
      </div>

      <div className="event-card-content">
        <p className="event-card-datetime">{formatEventDate(event.date)}</p>
        <h2 className="event-card-title">{event.title || 'Untitled event'}</h2>
        <dl className="event-card-details">
          <div>
            <dt>Venue</dt>
            <dd>{event.venue || 'To be announced'}</dd>
          </div>
          <div>
            <dt>Organizer</dt>
            <dd>{event.organizer || 'To be announced'}</dd>
          </div>
        </dl>

        <div className="event-seat-status">
          {availability.isFull ? (
            <span className="event-full-badge" role="status">
              Full
            </span>
          ) : (
            <>
              <div className="event-seat-status-copy">
                <span>Seats available</span>
                <strong>
                  {availableSeats} <span>of {totalSeats}</span>
                </strong>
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
            </>
          )}
        </div>

        <div className="event-card-actions">
          <button
            className="event-card-button"
            type="button"
            onClick={() => onViewDetails(event)}
          >
            View Details
          </button>
          {isRegistered && (
            <span className="event-card-registered" role="status">
              Registered <span aria-hidden="true">✓</span>
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default EventCard
