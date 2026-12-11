import { useState } from 'react'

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

function RegistrationForm({
  event = {},
  onSubmit = () => {},
  onCancel = () => {},
  error = '',
  isSuccess = false,
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  if (isSuccess) {
    return (
      <section
        className="registration-panel registration-success"
        aria-live="polite"
      >
        <span className="registration-success-mark" aria-hidden="true">
          ✓
        </span>
        <p className="registration-eyebrow">Registration complete</p>
        <h2>You’re all set!</h2>
        <p>
          Your registration for <strong>{event.title || 'this event'}</strong> is
          confirmed.
        </p>
        <button
          className="registration-primary-button"
          type="button"
          onClick={() => onCancel()}
        >
          Done / Close
        </button>
      </section>
    )
  }

  function handleSubmit(submitEvent) {
    submitEvent.preventDefault()
    onSubmit({ name: name.trim(), email: email.trim() })
  }

  return (
    <section className="registration-panel">
      <div className="registration-heading">
        <p className="registration-eyebrow">Save your spot</p>
        <h2>Register for {event.title || 'this event'}</h2>
        <dl className="registration-event-summary">
          <div>
            <dt>Date</dt>
            <dd>{formatEventDate(event.date)}</dd>
          </div>
          <div>
            <dt>Venue</dt>
            <dd>{event.venue || 'To be announced'}</dd>
          </div>
        </dl>
      </div>

      {error && (
        <div className="registration-error" role="alert">
          {error}
        </div>
      )}

      <form className="registration-form" onSubmit={handleSubmit}>
        <label>
          <span>Student Name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(changeEvent) => setName(changeEvent.target.value)}
            placeholder="Your full name"
            required
          />
        </label>
        <label>
          <span>Student Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(changeEvent) => setEmail(changeEvent.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <div className="registration-actions">
          <button
            className="registration-secondary-button"
            type="button"
            onClick={() => onCancel()}
          >
            Cancel
          </button>
          <button className="registration-primary-button" type="submit">
            Complete Registration
          </button>
        </div>
      </form>
    </section>
  )
}

export default RegistrationForm
