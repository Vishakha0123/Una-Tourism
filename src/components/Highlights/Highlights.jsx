import "./Highlights.css";

const items = [
  ["Known as", "Gateway to Dev Bhoomi"],
  ["Best time to visit", "October to March"],
  ["Nearest airport", "Chandigarh"],
  ["Famous for", "Chintpurni Shakti Peeth"],
];

export default function Highlights() {
  return (
    <section className="highlights reveal" aria-label="Quick facts">
      <ul>
        {items.map(([k, v]) => (
          <li key={k}><span>{k}</span><strong>{v}</strong></li>
        ))}
      </ul>
    </section>
  );
}