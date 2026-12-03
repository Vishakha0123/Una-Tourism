import { useState, useEffect, useRef } from "react";
import "./Culture.css";

const items = [
  { key: "festivals", title: "Festivals", teaser: "Navratri, melas and village fairs", img: "/images/festival.jpg", text: "Navratri at Chintpurni, local melas, and village fairs fill Una with colour, devotion and music throughout the year." },
  { key: "dance", title: "Folk Dance", teaser: "Naati and traditional performances", img: "/images/naati.jpg", text: "Naati, the graceful folk dance of Himachal, is performed in colourful traditional dress at fairs and festivals." },
  { key: "food", title: "Traditional Cuisine", teaser: "Dham, Siddu, Madra and more", img: "/images/Dham.jpg", text: "Dham, Siddu, Madra, and other local Himachali dishes, often served as a traditional festive meal." },
];

export default function Culture() {
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const data = items.find((i) => i.key === active);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);

  return (
    <section className="section culture" id="culture">
      <div className="section-head reveal">
        <span className="eyebrow">Culture</span>
        <h2>Culture of <em>Una</em></h2>
        <p>Rich Himachali culture through local festivals, folk dance, temples and traditional cuisine.</p>
      </div>

      <div className="culture-grid">
        {items.map((i) => (
          <button className="culture-card reveal" key={i.key} onClick={() => setActive(i.key)} aria-haspopup="dialog">
            <img src={i.img} alt="" loading="lazy" />
            <div className="culture-info">
              <h3>{i.title}</h3>
              <p>{i.teaser}</p>
              <span className="culture-more">Learn more →</span>
            </div>
          </button>
        ))}
      </div>

      {data && (
        <div className="modal-overlay" onClick={() => setActive(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={data.title} onClick={(e) => e.stopPropagation()}>
            <img src={data.img} alt={data.title} />
            <div className="modal-body">
              <h3>{data.title}</h3>
              <p>{data.text}</p>
              <button className="btn btn-primary" ref={closeRef} onClick={() => setActive(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}