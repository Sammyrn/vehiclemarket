// Single place for branding + contact details. Edit here, nothing else needs touching.
export const config = {
  name: "Bayelsa Auto Market",
  short: "BAM",
  tagline: "Find. List. Connect.",
  region: "Bayelsa State, Nigeria",
  // International format, digits only (no +, spaces or dashes). REPLACE with your vehicle-business number.
  whatsapp: "2349040237342",
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
  currency: "₦",
};

export const waLink = (message) =>
  `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
