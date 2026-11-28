import { config, waLink } from "../config.js";

const template = `Hello ${config.short}, I want to list my vehicle.

Make & model:
Year:
Condition (Brand New / Foreign Used / Nigerian Used):
Asking price:
Location:
Transmission & fuel:
Short description:

(I'm attaching my flier / photos)`;

export default function Sell() {
  return (
    <div className="container section narrow">
      <h1>Sell your vehicle</h1>
      <p>
        Already have a flier? Send it to us on WhatsApp and we list it for you. No flier? Send clear photos and
        the details below, and we'll design one.
      </p>

      <ol className="steps-list">
        <li>Tap the button to open WhatsApp with the details template filled in.</li>
        <li>Complete the details and attach your flier or photos (front, back, sides, interior, dashboard).</li>
        <li>We confirm the details with you, publish the listing, and handle buyer enquiries.</li>
      </ol>

      <a className="btn btn-wa" href={waLink(template)} target="_blank" rel="noreferrer">
        Send my vehicle on WhatsApp
      </a>

      <h2>What makes a good flier</h2>
      <ul>
        <li>One strong main photo plus a few smaller ones</li>
        <li>Make, model, year and condition in large text</li>
        <li>Clear asking price</li>
        <li>Location and a short list of key features</li>
      </ul>

      <p className="muted">
        By sending your vehicle you confirm you are the owner or authorised to sell it. See our <a href="/terms">Terms</a>.
      </p>
    </div>
  );
}
