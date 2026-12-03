import "./Places.css";

const places = [
  { name: "Chintpurni Temple", tag: "Pilgrimage", desc: "One of the revered Shakti Peethas, drawing devotees all year round.", img: "/images/temple.jpg", mapLink: "https://maps.google.com/?q=Chintpurni+Temple+Himachal+Pradesh", siteLink: "https://www.matashrichintpurni.com/" },
  { name: "Pong Dam", tag: "Nature", desc: "A vast reservoir and bird sanctuary with calm water and open views.", img: "/images/PongDam.jpg", mapLink: "https://maps.google.com/?q=Pong+Dam+Himachal+Pradesh", siteLink: "https://hpkangra.nic.in/tourist-place/pong-dam/" },
  { name: "Dera Baba Barbhag Singh", tag: "Spiritual", desc: "A peaceful spiritual hilltop site with a welcoming atmosphere.", img: "/images/baba.jpg", mapLink: "https://maps.google.com/?q=Dera+Baba+Barbhag+Singh", siteLink: "https://hpuna.nic.in/tourist-place/dera-baba-gurbarbhag-singh-mairi/" },
];

export default function Places() {
  return (
    <section className="band band-cream" id="places">
      <div className="section">
        <div className="section-head reveal">
          <span className="eyebrow">Places</span>
          <h2>Places to <em>visit</em></h2>
          <p>Sacred shrines and quiet waters, all within easy reach of Una.</p>
        </div>
        <div className="places-list">
          {places.map((p, i) => (
            <article className="place-row reveal" key={p.name}>
              <div className="place-photo">
                <img src={p.img} alt={p.name} loading="lazy" />
                <span className="place-no">0{i + 1}</span>
              </div>
              <div className="place-text">
                <span className="chip">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="place-links">
                  <a href={p.mapLink} target="_blank" rel="noopener noreferrer">View on map</a>
                  <a href={p.siteLink} target="_blank" rel="noopener noreferrer">Official site</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}