import "./Plan.css";

const plans = [
  { title: "How to Reach", desc: "Well connected by road and rail. Nearest airport is Chandigarh.", icon: "🚌", link: "https://hpuna.nic.in/how-to-reach/" },
  { title: "Best Time to Visit", desc: "October to March is ideal for pleasant weather and sightseeing.", icon: "🌤️", link: "https://www.google.com/search?q=Best+time+to+visit+Una+Himachal+Pradesh" },
  { title: "Stay & Booking", desc: "Luxury, mid-range and budget hotels available for all travelers.", icon: "🏨", link: "https://www.tripadvisor.in/Hotels-g1156040-Una_Una_District_Himachal_Pradesh-" },
  { title: "Local Travel", desc: "Taxis, buses and autos are easily available within the city.", icon: "🚕", link: "https://www.google.com/search?q=Local+transport+in+Una+Himachal+Pradesh" },
];

export default function Plan() {
  return (
    <section className="section plan" id="plan">
      <div className="section-head reveal">
        <span className="eyebrow">Plan</span>
        <h2>Plan your <em>trip</em></h2>
        <p>Everything you need for a smooth and memorable visit to Una.</p>
      </div>
      <div className="plan-grid swipe reveal">
        {plans.map((p) => (
          <a className="plan-card" key={p.title} href={p.link} target="_blank" rel="noopener noreferrer">
            <div className="plan-icon" aria-hidden="true">{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}