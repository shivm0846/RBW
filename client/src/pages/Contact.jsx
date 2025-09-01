export default function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>
      <div className="contact-info">
        <p><strong>Contractor:</strong> Rajesh Sharma</p>
        <p><strong>Phone:</strong> +91 9876543210</p>
        <p><strong>Email:</strong> paintpolish@example.com</p>
        <p><strong>Address:</strong> 123 Main Road, Delhi, India</p>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}
