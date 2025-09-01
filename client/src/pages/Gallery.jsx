const images = [
  "/images/work1.jpg",
  "/images/work2.jpg",
  "/images/work3.jpg",
  "/images/work4.jpg",
];

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Our Work Gallery</h2>
      <div className="gallery-grid">
        {images.map((img, i) => (
          <img key={i} src={img} alt={`work-${i}`} />
        ))}
      </div>
    </section>
  );
}
