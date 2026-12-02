/**
 * Quick quote card on the home hero. A plain GET form: it works without
 * JavaScript and hands its values to the full form on /contact, which is
 * prefilled from the query string.
 */
export function QuoteCard() {
  return (
    <form action="/contact" method="get" className="quote-card" aria-labelledby="quote-card-title">
      <h2 id="quote-card-title" className="quote-card__title">
        Start a quote
      </h2>

      <fieldset className="quote-card__mode">
        <legend className="visually-hidden">Transport mode</legend>
        <label>
          <input type="radio" name="mode" value="air" defaultChecked />
          <span>
            <PlaneIcon /> Air
          </span>
        </label>
        <label>
          <input type="radio" name="mode" value="sea" />
          <span>
            <ShipIcon /> Sea
          </span>
        </label>
      </fieldset>

      <div className="quote-card__fields">
        <div className="quote-card__field">
          <label htmlFor="qc-from">From</label>
          <input id="qc-from" name="from" type="text" placeholder="Origin city or airport" autoComplete="off" />
        </div>
        <div className="quote-card__field">
          <label htmlFor="qc-to">To</label>
          <input id="qc-to" name="to" type="text" placeholder="Destination" autoComplete="off" />
        </div>
        <div className="quote-card__field">
          <label htmlFor="qc-cargo">Cargo</label>
          <input id="qc-cargo" name="cargo" type="text" placeholder="e.g. 3 pallets of spare parts" autoComplete="off" />
        </div>
        <button type="submit" className="btn btn--accent quote-card__submit">
          Continue
          <ArrowIcon />
        </button>
      </div>
    </form>
  );
}

function PlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M21 15.5v-1.8l-7.5-4.5V4.5a1.5 1.5 0 0 0-3 0v4.7L3 13.7v1.8l7.5-2.2v4.2l-2 1.5V20.5l3.5-1 3.5 1V19l-2-1.5v-4.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function ShipIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17.5 5 13h14l2 4.5" />
      <path d="M7 13V8.5h6V13M13 10.5h3V13" />
      <path d="M2.5 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
