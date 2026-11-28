import vehicles from "./data/vehicles.json";

// Every file in assets/fliers is bundled automatically; vehicles.json just names the file.
const fliers = import.meta.glob("./assets/fliers/*", {
  eager: true,
  query: "?url",
  import: "default",
});

const assets = import.meta.glob("./assets/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export const flierUrl = (file) => fliers[`./assets/fliers/${file}`] || "";
export const assetUrl = (file) => assets[`./assets/${file}`] || "";

export const allVehicles = vehicles.map((v) => {
  const imageUrls = Array.isArray(v.images)
    ? v.images.map((image) => assetUrl(image)).filter(Boolean)
    : [];

  return {
    ...v,
    flierSrc: flierUrl(v.flier),
    imageUrls,
    displayImage: imageUrls[0] || flierUrl(v.flier),
  };
});

export const categories = [...new Set(vehicles.map((v) => v.category))];
export const makes = [...new Set(vehicles.map((v) => v.make))].sort();
export const conditions = ["Brand New", "Foreign Used", "Nigerian Used"];

export const priceSteps = [
  [0, "Any price"],
  [3000000, "Up to ₦3m"],
  [5000000, "Up to ₦5m"],
  [10000000, "Up to ₦10m"],
  [20000000, "Up to ₦20m"],
  [40000000, "Up to ₦40m"],
];

export const formatPrice = (n, currency = "₦") =>
  n ? `${currency}${Number(n).toLocaleString("en-NG")}` : "Call for price";

export const specLine = (v) =>
  [v.year, v.transmission, v.fuel, v.mileage ? `${Number(v.mileage).toLocaleString("en-NG")} km` : null]
    .filter(Boolean)
    .join(" • ");
