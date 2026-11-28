import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { allVehicles, formatPrice } from "../vehicles.js";
import { config, waLink } from "../config.js";
import FlierCard from "../components/FlierCard.jsx";

export default function VehicleDetail() {
  const { id } = useParams();
  const [zoom, setZoom] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const v = allVehicles.find((x) => x.id === id);

  if (!v) {
    return (
      <div className="container section empty">
        <p>That vehicle is no longer listed.</p>
        <Link to="/vehicles" className="btn btn-accent">See all vehicles</Link>
      </div>
    );
  }

  const url = typeof window !== "undefined" ? window.location.href : "";
  const message = `Hello ${config.short}, I'm interested in the ${v.title} (${formatPrice(v.price, config.currency)}). Is it still available?\n${url}`;
  const related = allVehicles.filter((x) => x.category === v.category && x.id !== v.id).slice(0, 4);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: v.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* cancelled */
    }
  };

  const gallery = (v.imageUrls && v.imageUrls.length ? v.imageUrls : [v.flierSrc]).filter(Boolean);
  const mainImage = gallery[activeImage] || gallery[0] || v.flierSrc;

  const facts = [
    ["Year", v.year],
    ["Condition", v.condition],
    ["Make", v.make],
    ["Type", v.category],
    ["Transmission", v.transmission],
    ["Fuel", v.fuel],
    ["Mileage", v.mileage ? `${Number(v.mileage).toLocaleString("en-NG")} km` : null],
    ["Colour", v.colour],
    ["Engine", v.engine],
    ["Location", v.location],
  ].filter(([, val]) => val);

  return (
    <div className="container section">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/vehicles">Vehicles</Link> / <span>{v.title}</span>
      </nav>

      <div className="detail">
        <div className="detail-main">
          <button className="detail-flier" onClick={() => setZoom(true)} aria-label="Enlarge vehicle image">
            <img src={`https://res.cloudinary.com/dnha45nch/image/upload/v1795885149/${mainImage}`} alt={`${v.title} image`} />
          </button>

          {gallery.length > 1 && (
            <div className="gallery-thumbs" aria-label="Vehicle gallery thumbnails">
              {gallery.map((image, index) => (
                <button
                  key={`${v.id}-${index}`}
                  type="button"
                  className={`thumb ${index === activeImage ? "active" : ""}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                >
                  <img src={`https://res.cloudinary.com/dnha45nch/image/upload/v1795885149/${image}`} alt={`${v.title} thumbnail ${index + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          )}

          <h2>Overview</h2>
          <dl className="specs">
            {facts.map(([k, val]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>

          {v.description && (
            <>
              <h2>Seller's notes</h2>
              <p>{v.description}</p>
            </>
          )}

          {v.mapUrl && (
            <p>
              <a href={v.mapUrl} target="_blank" rel="noreferrer">See location on map</a>
            </p>
          )}
        </div>

        <aside className="panel">
          <h1>{v.title}</h1>
          <p className="price big">{formatPrice(v.price, config.currency)}</p>
          {(v.condition || v.location) && (
            <p className="spec">{[v.condition, v.location].filter(Boolean).join(" • ")}</p>
          )}

          <a className="btn btn-wa btn-lg block" href={waLink(message)} target="_blank" rel="noreferrer">
            Ask about this vehicle
          </a>
          <div className="panel-row">
            <a className="btn btn-outline" href={v.flierSrc} download={`${v.id}-flier`}>Save flier</a>
            <button className="btn btn-outline" onClick={share}>{copied ? "Link copied" : "Share"}</button>
          </div>
          <p className="muted">Inspect the car and check its papers before you pay.</p>
        </aside>
      </div>

      {related.length > 0 && (
        <>
          <h2>More {v.category.toLowerCase()}</h2>
          <div className="grid">{related.map((r) => <FlierCard key={r.id} vehicle={r} />)}</div>
        </>
      )}

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)} role="dialog" aria-modal="true">
          <img src={`https://res.cloudinary.com/dnha45nch/image/upload/v1795885149/${mainImage}`} alt={`${v.title} image enlarged`} />
          <button className="lightbox-close" aria-label="Close">×</button>
        </div>
      )}
    </div>
  );
}
