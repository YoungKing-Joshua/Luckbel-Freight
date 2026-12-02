import { isPlaceholder, site } from "@/content/site";

/**
 * A drawn, map-like panel with the office address and a directions link.
 * It deliberately isn't a live map: no third-party embed, cookies or API key.
 * To use a real map later, replace the <svg> with an embed (e.g. a Google
 * Maps or OpenStreetMap iframe) inside .map-card__map.
 */
export function MapPlaceholder() {
  const lines = site.contact.addressLines;
  const hasAddress = !lines.some(isPlaceholder);
  const query = encodeURIComponent(lines.join(", "));
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <figure className="map-card" aria-labelledby="map-card-title">
      <div className="map-card__map" aria-hidden="true">
        <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="220" fill="#e9f2fe" />
          {/* blocks */}
          <g fill="#dceafd">
            <rect x="20" y="18" width="70" height="38" rx="6" />
            <rect x="140" y="18" width="110" height="38" rx="6" />
            <rect x="300" y="18" width="80" height="38" rx="6" />
            <rect x="20" y="92" width="70" height="44" rx="6" />
            <rect x="300" y="92" width="80" height="44" rx="6" />
          </g>
          {/* river */}
          <path d="M-10 196 C 70 168 150 214 235 186 S 360 150 420 166" fill="none" stroke="#cfe3fb" strokeWidth="20" />
          {/* roads */}
          <g fill="none" stroke="#fff" strokeLinecap="round">
            <path d="M-10 74 H410" strokeWidth="10" />
            <path d="M115 -10 V230" strokeWidth="10" />
            <path d="M275 -10 V160" strokeWidth="8" />
            <path d="M115 150 L410 120" strokeWidth="6" />
            <path d="M-10 150 H115" strokeWidth="5" opacity="0.8" />
          </g>
        </svg>
        <span className="map-card__pin">
          <svg viewBox="0 0 24 32" width="28" height="36">
            <path d="M12 0C5.4 0 0 5.3 0 11.8 0 20.6 12 32 12 32s12-11.4 12-20.2C24 5.3 18.6 0 12 0z" fill="#0b1d36" />
            <circle cx="12" cy="11.5" r="4.5" fill="#ff8a3d" />
          </svg>
        </span>
        {isDev ? <span className="placeholder-flag">Map placeholder</span> : null}
      </div>
      <figcaption className="map-card__caption">
        <h2 id="map-card-title" className="map-card__title">
          Find our office
        </h2>
        <p>{lines.join(", ")}</p>
        {hasAddress ? (
          <a
            className="text-link"
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : isDev ? (
          <p className="map-card__note">A directions link appears here once the address is filled in.</p>
        ) : null}
      </figcaption>
    </figure>
  );
}
