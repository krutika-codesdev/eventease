export function getEventById(events, eventId) {
  return events.find(
    (event) => event.id === Number(eventId)
  ) || null;
}

export function getUpcomingEvents(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return events.filter(
    (event) => new Date(`${event.date}T00:00:00`) >= today
  );
}

export function getFeaturedEvents(events) {
  return events.filter((event) => event.featured);
}

export function getEventAvailability(event, registrations) {
  const registeredCount = registrations.filter(
    (registration) => registration.eventId === event.id
  ).length;

  const availableSeats = Math.max(
    0,
    event.seats - registeredCount
  );

  return {
    totalSeats: event.seats,
    registeredCount,
    availableSeats,
    isFull: availableSeats === 0
  };
}