import "./Map.css";

export default function Map() {
  return (
    <section className="section map-section" id="map">
      <div className="section-head reveal">
        <span className="eyebrow">Map</span>
        <h2>Locate <em>Una</em></h2>
        <p>Find your way around Una, Himachal Pradesh.</p>
      </div>
      <div className="map-container reveal">
        <iframe
          title="Map of Una, Himachal Pradesh"
          src="https://www.google.com/maps?q=Una,Himachal%20Pradesh&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <a className="btn btn-ghost map-link" href="https://maps.google.com/?q=Una,Himachal+Pradesh" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
    </section>
  );
}