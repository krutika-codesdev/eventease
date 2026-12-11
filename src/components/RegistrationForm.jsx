import { useState } from 'react'

function RegistrationForm({
  event = {},
  onSubmit = () => {},
  onCancel = () => {},
  error = '',
  isSuccess = false,
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [tickets, setTickets] = useState('1')

  if (isSuccess) {
    return (
      <section className="registration-panel registration-success" aria-live="polite">
        <span className="registration-success-mark" aria-hidden="true">
          ✓
        </span>
        <h2>You’re registered!</h2>
        <p>
          Your spot{Number(tickets) === 1 ? '' : 's'} for{' '}
          <strong>{event.title || 'this event'}</strong> {Number(tickets) === 1 ? 'is' : 'are'} confirmed.
        </p>
        <button className="registration-primary-button" type="button" onClick={onCancel}>
          Done / Close
        </button>
      </section>
    )
  }

  function handleSubmit(submitEvent) {
    submitEvent.preventDefault()
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      tickets: Number(tickets),
    })
  }

  return (
    <section className="registration-panel">
      <div className="registration-heading">
        <p className="registration-eyebrow">Save your spot</p>
        <h2>Register for {event.title || 'this event'}</h2>
        <p>Enter your details to complete your registration.</p>
      </div>

      {error && (
        <div className="registration-error" role="alert">
          {error}
        </div>
      )}

      <form className="registration-form" onSubmit={handleSubmit}>
        <label>
          <span>Full Name</span>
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
          <span>Email</span>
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
        <label>
          <span>Number of Tickets</span>
          <input
            type="number"
            name="tickets"
            min="1"
            step="1"
            value={tickets}
            onChange={(changeEvent) => setTickets(changeEvent.target.value)}
            required
          />
        </label>

        <div className="registration-actions">
          <button
            className="registration-secondary-button"
            type="button"
            onClick={onCancel}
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
