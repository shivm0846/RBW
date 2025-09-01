const members = [
  { name: "Rajesh Sharma", role: "Head Contractor", img: "/images/member1.jpg" },
  { name: "Vikas Mehta", role: "Senior Painter", img: "/images/member2.jpg" },
  { name: "Anil Kumar", role: "Polish Specialist", img: "/images/member3.jpg" },
];

export default function Team() {
  return (
    <section className="team">
      <h2>Our Team</h2>
      <div className="team-grid">
        {members.map((m, i) => (
          <div key={i} className="team-card">
            <img src={m.img} alt={m.name} />
            <h3>{m.name}</h3>
            <p>{m.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
