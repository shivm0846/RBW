export default function Home() {
  return (
    <section className="home">
      <h2>Welcome to Paint & Polish Contractor</h2>
      <p>
        We provide professional painting and polishing services for homes,
        offices, and commercial spaces.
      </p>
      <div className="services">
        <div className="card">
          <h3>Interior Painting</h3>
          <p>Transform your interiors with vibrant colors.</p>
        </div>
        <div className="card">
          <h3>Wood Polish</h3>
          <p>Bring life back to your furniture with our polish services.</p>
        </div>
        <div className="card">
          <h3>Exterior Painting</h3>
          <p>Protect and beautify your exterior walls.</p>
        </div>
      </div>
    </section>
  );
}
