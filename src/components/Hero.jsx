function Hero({
  searchQuery = '',
  onSearchChange = () => {},
  categories = ['All', 'Tech', 'Music', 'Workshop', 'Sports'],
  selectedCategory = 'All',
  onCategoryChange = () => {},
}) {
  return (
    <section className="event-hero" aria-labelledby="event-hero-title">
      <div className="event-hero-content">
        <p className="event-hero-eyebrow">Make room for something great</p>
        <h1 id="event-hero-title">Discover events happening near you</h1>
        <p className="event-hero-subtitle">
          Find your people, explore your interests, and make your next day
          unforgettable.
        </p>

        <label className="event-search">
          <span className="event-search-icon" aria-hidden="true" />
          <span className="visually-hidden">Search events</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search events, places, or interests"
          />
        </label>

        <div
          className="category-list"
          role="group"
          aria-label="Filter events by category"
        >
          {categories.map((category) => (
            <button
              className={`category-pill${selectedCategory === category ? ' is-selected' : ''}`}
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
