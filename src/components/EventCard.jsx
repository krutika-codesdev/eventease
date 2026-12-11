function EventCard({ event = {}, onSelectEvent = () => {}, isRegistered = false }) {
  const image = event.image || event.imageUrl
  const title = event.title || 'Untitled event'
  const spotsLeft =
    event.spotsLeft ?? event.spotsRemaining ?? event.availableSpots ?? event.spots

  return (
    <article className="event-card">
      <div className="event-card-media">
        {image ? (
          <img className="event-card-image" src={image} alt={title} loading="lazy" />
        ) : (
          <div className="event-card-placeholder" aria-label="Event image unavailable">
            <span aria-hidden="true">E</span>
          </div>
        )}
        <span className="event-card-category">{event.category || 'Event'}</span>
      </div>

      <div className="event-card-content">
        <p className="event-card-datetime">
          <span>{event.date || 'Date to be announced'}</span>
          <span aria-hidden="true">·</span>
          <span>{event.time || 'Time to be announced'}</span>
        </p>
        <h2 className="event-card-title">{title}</h2>
        <p className="event-card-location">
          <span className="event-card-meta-label">Location</span>
          <span>{event.location || 'Location to be announced'}</span>
        </p>
        <div className="event-card-footer">
          <p className="event-card-spots">
            <span className="event-card-meta-label">Spots left</span>
            <strong>{spotsLeft ?? '—'}</strong>
          </p>
          {isRegistered ? (
            <span className="event-card-registered" role="status">
              Registered <span aria-hidden="true">✓</span>
            </span>
          ) : (
            <button
              className="event-card-button"
              type="button"
              onClick={() => onSelectEvent(event)}
            >
              View Details
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default EventCard
