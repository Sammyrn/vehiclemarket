import { Link, useNavigate } from "react-router-dom";
import FlierCard from "../components/FlierCard.jsx";
import TypeIcon from "../components/TypeIcon.jsx";
import { allVehicles, categories, makes, priceSteps } from "../vehicles.js";
import { useFilters } from "../store/useFilters.js";
import { config } from "../config.js";

export default function Home() {
  const navigate = useNavigate();
  const { make, category, maxPrice, setMake, setCategory, setMaxPrice, reset } = useFilters();
  const featured = allVehicles.filter((v) => v.featured).slice(0, 4);
  const newest = [...allVehicles].sort((a, b) => (b.year || 0) - (a.year || 0)).slice(0, 4);

  const counts = Object.fromEntries(categories.map((c) => [c, allVehicles.filter((v) => v.category === c).length]));

  const search = (e) => {
    e.preventDefault();
    navigate("/vehicles");
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Find your next vehicle in {config.region.split(",")[0]}</h1>
          <p>Browse real fliers from real sellers. Tap WhatsApp when you find one you like.</p>

          <form className="search" onSubmit={search}>
            <label>
              Make
              <select value={make} onChange={(e) => setMake(e.target.value)}>
                <option>All</option>
                {makes.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label>
              Type
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>
              Budget
              <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
                {priceSteps.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
              </select>
            </label>
            <button className="btn btn-accent btn-lg" type="submit">
              Show {allVehicles.length} vehicles
            </button>
          </form>
        </div>
      </section>

      <section className="container section">
        <h2>Browse by type</h2>
        <div className="type-grid">
          {categories.map((c) => (
            <Link key={c} to="/vehicles" className="type-tile" onClick={() => { reset(); setCategory(c); }}>
              <TypeIcon type={c} />
              <span className="type-name">{c}</span>
              <span className="muted">{counts[c]} for sale</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured vehicles</h2>
          <Link to="/vehicles" onClick={reset}>See all vehicles</Link>
        </div>
        <div className="grid">{featured.map((v) => <FlierCard key={v.id} vehicle={v} />)}</div>
      </section>

      <section className="trust">
        <div className="container trust-grid">
          <div>
            <strong>We check ownership papers</strong>
            <p>Sellers send proof of ownership before a listing goes live.</p>
          </div>
          <div>
            <strong>We arrange the viewing</strong>
            <p>Our team sets up inspections so you see the car before you pay.</p>
          </div>
          <div>
            <strong>One tap to talk</strong>
            <p>Every listing opens WhatsApp with the vehicle already named.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Newest models</h2>
          <Link to="/vehicles" onClick={reset}>See all vehicles</Link>
        </div>
        <div className="grid">{newest.map((v) => <FlierCard key={v.id} vehicle={v} />)}</div>
      </section>

      <section className="container section">
        <div className="sell-banner">
          <div>
            <h2>Selling a vehicle?</h2>
            <p>Send us your flier or photos on WhatsApp. We list it and handle the buyers.</p>
          </div>
          <Link to="/sell" className="btn btn-accent btn-lg">List your vehicle</Link>
        </div>
      </section>
    </>
  );
}
