export function searchEvents(events, searchTerm) {
  const query = searchTerm.trim().toLowerCase();

  if (!query) return events;

  return events.filter((event) =>
    [
      event.title,
      event.category,
      event.organizer,
      event.venue,
      event.description
    ].some((value) =>
        String(value || "").toLowerCase().includes(query)
    )
  );
}

export function filterEvents(events, category) {
  if (!category || category === "All") {
    return events;
  }

  return events.filter(
    (event) => event.category === category
  );
}

export function getFilteredEvents(events, searchTerm, category) {
  const categoryFiltered = filterEvents(events, category);

  return searchEvents(categoryFiltered, searchTerm);
}