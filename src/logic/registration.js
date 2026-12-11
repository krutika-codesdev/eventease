const STORAGE_KEY = "eventease_registrations";

export function getRegistrations() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function registerForEvent(event, student) {
  const registrations = getRegistrations();

  const alreadyRegistered = registrations.some(
    (registration) =>
      registration.eventId === event.id &&
      registration.email.toLowerCase() === student.email.trim().toLowerCase()
  );

  if (alreadyRegistered) {
    return {
      success: false,
      message: "You are already registered for this event."
    };
  }

  const registration = {
    id: `${event.id}-${Date.now()}`,
    eventId: event.id,
    title: event.title,
    category: event.category,
    date: event.date,
    venue: event.venue,
    name: student.name.trim(),
    email: student.email.trim().toLowerCase(),
    registeredAt: new Date().toISOString()
  };

  registrations.push(registration);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));

  return {
    success: true,
    message: "Registration successful!",
    registration
  };
}

export function isRegistered(eventId, email) {
  return getRegistrations().some(
    (registration) =>
      registration.eventId === eventId &&
      registration.email === email.trim().toLowerCase()
  );
}