import { useEffect } from 'react'

function EventDetails({
  event = null,
  onClose = () => {},
  onRegisterClick = () => {},
  isRegistered = false,
}) {
  useEffect(() => {
    if (!event) {
      return undefined
    }

    function handleKeyDown(keyEvent) {
      if (keyEvent.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [event, onClose])

  if (!event) {
    return null
  }

  const image = event.image || event.imageUrl
  const title = event.title || 'Untitled event'
  const spotsLeft =
    event.spotsLeft ?? event.spotsRemaining ?? event.availableSpots ?? event.spots
  const updates = Array.isArray(event.updates) ? event.updates : [event.updates]

  return (
    <div
      className="event-modal-backdrop"
      onClick={onClose}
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
          onClick={onClose}
          aria-label="Close event details"
        >
          ×
        </button>

        <div className="event-modal-media">
          {image ? (
            <img src={image} alt={title} />
          ) : (
            <div className="event-modal-placeholder" aria-label="Event image unavailable">
              <span aria-hidden="true">E</span>
            </div>
          )}
          <span className="event-modal-category">{event.category || 'Event'}</span>
        </div>

        <div className="event-modal-content">
          <h2 id="event-modal-title">{title}</h2>
          <dl className="event-modal-facts">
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
            <div>
              <dt>Spots left</dt>
              <dd>{spotsLeft ?? '—'}</dd>
            </div>
          </dl>

          <div className="event-modal-description">
            <h3>About this event</h3>
            <p>{event.description || 'More event details will be available soon.'}</p>
          </div>

          {event.updates && (
            <aside className="event-updates">
              <h3>Announcements &amp; updates</h3>
              <ul>
                {updates.map((update, index) => {
                  const message =
                    typeof update === 'string'
                      ? update
                      : update?.message || update?.text || update?.title

                  return message ? <li key={`${message}-${index}`}>{message}</li> : null
                })}
              </ul>
            </aside>
          )}

          <button
            className="event-modal-register"
            type="button"
            onClick={() => onRegisterClick(event)}
            disabled={isRegistered}
          >
            {isRegistered ? 'Already Registered' : 'Register Now'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default EventDetails
