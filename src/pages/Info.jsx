import { Link } from "react-router-dom";
import { config } from "../config.js";

const Page = ({ title, children }) => (
  <div className="container section narrow">
    <h1>{title}</h1>
    {children}
  </div>
);

export const About = () => (
  <Page title={`About ${config.name}`}>
    <p>
      {config.name} ({config.short}) connects vehicle buyers and sellers across {config.region}. {config.tagline}
    </p>
    <p>
      We act as the agent for every listing: sellers send us their vehicle details and flier, buyers enquire through
      WhatsApp, and our team arranges viewings and inspections.
    </p>
    <Link to="/vehicles" className="btn btn-primary">Browse vehicles</Link>
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy">
    <p>We collect only what you send us on WhatsApp, such as your name, phone number and vehicle details, to process your enquiry or listing.</p>
    <p>We don't sell your personal information. Flier images and vehicle details you submit are published on this site for the purpose of selling the vehicle.</p>
    <p>This site doesn't use accounts or store personal data in your browser beyond your current search filters. To remove a listing or your details, message us on WhatsApp.</p>
  </Page>
);

export const Terms = () => (
  <Page title="Terms of Use">
    <p>Listings are provided by vehicle owners through {config.name}. We work to keep details accurate but do not guarantee them.</p>
    <p>Buyers should inspect the vehicle and verify ownership documents before paying. Never pay before seeing the vehicle and its papers.</p>
    <p>Sellers confirm they own, or are authorised to sell, any vehicle they submit, and that the information provided is truthful.</p>
    <p>We may remove any listing at our discretion.</p>
  </Page>
);

export const NotFound = () => (
  <Page title="Page not found">
    <p>The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn btn-primary">Go home</Link>
  </Page>
);
