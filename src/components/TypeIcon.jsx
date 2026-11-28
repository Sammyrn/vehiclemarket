// Simple side-view silhouettes, one per vehicle type. Uses currentColor so CSS controls the colour.
const shapes = {
  Cars: (
    <>
      <path d="M6 34h4l3-10c1-3 3-5 7-5h18c4 0 6 1 9 5l6 6c3 0 6 1 6 4v0H6z" />
      <circle cx="20" cy="36" r="5" className="wheel" />
      <circle cx="52" cy="36" r="5" className="wheel" />
    </>
  ),
  SUVs: (
    <>
      <path d="M5 36V26c0-3 2-5 5-5l8-9h26c3 0 5 1 6 4l4 8c4 0 6 2 6 5v7z" />
      <circle cx="20" cy="37" r="5" className="wheel" />
      <circle cx="54" cy="37" r="5" className="wheel" />
    </>
  ),
  "Trucks & Pickups": (
    <>
      <path d="M4 36V24h22v-9h14l8 9h12c3 0 5 2 5 5v7z" />
      <circle cx="18" cy="37" r="5" className="wheel" />
      <circle cx="54" cy="37" r="5" className="wheel" />
    </>
  ),
  Buses: (
    <>
      <path d="M4 36V14c0-2 1-3 3-3h50c3 0 5 2 5 5v20z" />
      <rect x="10" y="16" width="10" height="9" rx="1" className="window" />
      <rect x="24" y="16" width="10" height="9" rx="1" className="window" />
      <rect x="38" y="16" width="10" height="9" rx="1" className="window" />
      <circle cx="18" cy="37" r="5" className="wheel" />
      <circle cx="52" cy="37" r="5" className="wheel" />
    </>
  ),
  "Tricycles & Bikes": (
    <>
      <path d="M10 34V20l6-8h18v8l6 14z" />
      <path d="M34 20h14l8 14H36z" />
      <circle cx="16" cy="37" r="5" className="wheel" />
      <circle cx="44" cy="37" r="5" className="wheel" />
      <circle cx="58" cy="37" r="5" className="wheel" />
    </>
  ),
};

export default function TypeIcon({ type, size = 84 }) {
  return (
    <svg className="type-icon" width={size} height={(size * 46) / 64} viewBox="0 0 64 46" aria-hidden="true">
      {shapes[type] || shapes.Cars}
    </svg>
  );
}
