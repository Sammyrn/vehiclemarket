import { Link } from "react-router-dom";
import { formatPrice, specLine } from "../vehicles.js";
import { config, waLink } from "../config.js";

// The flier IS the listing. "grid" is the compact card, "row" is the wide search-result row.
export default function FlierCard({ vehicle: v, row = false }) {
  const to = `/vehicles/${v.id}`;
  const imageSrc = v.displayImage || v.flierSrc;

  return (
    <article className={`card ${row ? "card-row" : ""}`}>
      <Link to={to} className="card-img" aria-label={`View ${v.title}`}>
        <img src={`https://res.cloudinary.com/dnha45nch/image/upload/v1795885149/${imageSrc}`} alt={`${v.title} image`} loading="lazy" />
        {v.featured && <span className="tag tag-feat">Featured</span>}
      </Link>

      <div className="card-body">
        <h3>
          <Link to={to}>{v.title}</Link>
        </h3>
        <p className="price">{formatPrice(v.price, config.currency)}</p>
        <p className="spec">{specLine(v)}</p>
        {(v.condition || v.location) && (
          <p className="meta">
            {v.condition && <span className="pill">{v.condition}</span>}
            {v.location && <span>{v.location}</span>}
          </p>
        )}
        {row && (
          <a
            className="btn btn-wa btn-sm"
            href={waLink(`Hello ${config.short}, is the ${v.title} still available?`)}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        )}
      </div>
    </article>
  );
}
