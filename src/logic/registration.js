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

  const name = student.name.trim();
  const email = student.email.trim().toLowerCase();

  if (!name || !email) {
    return {
      success: false,
      message: "Name and email are required."
    };
  }

  const alreadyRegistered = registrations.some(
    (registration) =>
      registration.eventId === event.id &&
      registration.email === email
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
    name,
    email,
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

export function getStudentRegistrations(email) {
  const normalizedEmail = email.trim().toLowerCase();

  return getRegistrations().filter(
    (registration) => registration.email === normalizedEmail
  );
}

export function cancelRegistration(registrationId) {
  const registrations = getRegistrations();

  const updatedRegistrations = registrations.filter(
    (registration) => registration.id !== registrationId
  );

  if (updatedRegistrations.length === registrations.length) {
    return false;
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedRegistrations)
  );

  return true;
}

export function isRegistered(eventId, email) {
  return getRegistrations().some(
    (registration) =>
      registration.eventId === eventId &&
      registration.email === email.trim().toLowerCase()
  );
}