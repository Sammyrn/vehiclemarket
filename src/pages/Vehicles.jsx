import { useMemo, useState } from "react";
import FlierCard from "../components/FlierCard.jsx";
import { allVehicles, categories, conditions, makes, priceSteps } from "../vehicles.js";
import { useFilters } from "../store/useFilters.js";

export default function Vehicles() {
  const f = useFilters();
  const [view, setView] = useState("list");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = f.query.trim().toLowerCase();
    let list = allVehicles.filter(
      (v) =>
        (f.category === "All" || v.category === f.category) &&
        (f.condition === "All" || v.condition === f.condition) &&
        (f.make === "All" || v.make === f.make) &&
        (!f.maxPrice || v.price <= f.maxPrice) &&
        (!q || `${v.title} ${v.make} ${v.location} ${v.year}`.toLowerCase().includes(q))
    );
    if (f.sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    else if (f.sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    else list = [...list].sort((a, b) => (b.year || 0) - (a.year || 0));
    return list;
  }, [f.query, f.category, f.condition, f.make, f.maxPrice, f.sort]);

  const Group = ({ title, value, onChange, options }) => (
    <fieldset className="fgroup">
      <legend>{title}</legend>
      {["All", ...options].map((o) => (
        <label key={o} className="radio">
          <input type="radio" name={title} checked={value === o} onChange={() => onChange(o)} />
          {o}
        </label>
      ))}
    </fieldset>
  );

  return (
    <div className="container section">
      <h1 className="page-title">Vehicles for sale</h1>

      <div className="results-layout">
        <button className="btn btn-outline filters-toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Hide filters" : "Show filters"}
        </button>

        <aside className={`sidebar ${open ? "open" : ""}`}>
          <input
            type="search"
            className="field"
            placeholder="Search make, model, year"
            value={f.query}
            onChange={(e) => f.setQuery(e.target.value)}
          />
          <Group title="Type" value={f.category} onChange={f.setCategory} options={categories} />
          <Group title="Make" value={f.make} onChange={f.setMake} options={makes} />
          <Group title="Condition" value={f.condition} onChange={f.setCondition} options={conditions} />
          <label className="fgroup">
            <span className="legend">Budget</span>
            <select className="field" value={f.maxPrice} onChange={(e) => f.setMaxPrice(e.target.value)}>
              {priceSteps.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          </label>
          <button className="btn btn-outline btn-sm" onClick={f.reset}>Clear all filters</button>
        </aside>

        <section>
          <div className="results-bar">
            <p className="muted">{results.length} vehicle{results.length === 1 ? "" : "s"} found</p>
            <div className="results-tools">
              <select className="field" value={f.sort} onChange={(e) => f.setSort(e.target.value)} aria-label="Sort">
                <option value="newest">Newest year</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
              <div className="seg" role="group" aria-label="Layout">
                <button className={view === "list" ? "on" : ""} onClick={() => setView("list")}>List</button>
                <button className={view === "grid" ? "on" : ""} onClick={() => setView("grid")}>Grid</button>
              </div>
            </div>
          </div>

          {results.length ? (
            <div className={view === "grid" ? "grid" : "rows"}>
              {results.map((v) => <FlierCard key={v.id} vehicle={v} row={view === "list"} />)}
            </div>
          ) : (
            <div className="empty">
              <p>No vehicles match these filters. Try a higher budget or clear a filter.</p>
              <button className="btn btn-accent" onClick={f.reset}>Clear all filters</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
