import "./Stay.css";

const stays = [
  { title: "Luxury Hotels", desc: "Comfort, views and premium service.", img: "/images/look.jpg", alt: "Luxury hotel in Una", link: "https://www.makemytrip.com/hotels/hotel_parth-details-una.html" },
  { title: "Mid-range Hotels", desc: "Affordable and family friendly.", img: "/images/images.jpg", alt: "Mid-range hotel in Una", link: "https://www.makemytrip.com/hotels/shukrana_resort_and_spa-details-una.html" },
  { title: "Budget Stays", desc: "Comfortable stays with modern amenities.", img: "/images/hotel.jpg", alt: "Budget stay in Una", link: "https://www.makemytrip.com/hotels/hotel_suvidha_palace-details-una.html" },
];

export default function Stay() {
  return (
    <section className="band band-cream stay" id="stay">
      <div className="section">
      <div className="section-head reveal">
        <span className="eyebrow">Stay</span>
        <h2>Stay in <em>Una</em></h2>
        <p>Options for every kind of traveler and budget.</p>
      </div>
      <div className="stay-grid swipe reveal">
        {stays.map((s) => (
          <a className="stay-card" key={s.title} href={s.link} target="_blank" rel="noopener noreferrer">
            <img src={s.img} alt={s.alt} loading="lazy" />
            <div className="stay-body">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span>View on MakeMyTrip →</span>
            </div>
          </a>
        ))}
      </div>
      </div>
    </section>
  );
}