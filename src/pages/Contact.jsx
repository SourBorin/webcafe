import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1>📞 Contact Us</h1>
        <p>We'd love to hear from you!</p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <p>📍 Phnom Penh, Cambodia</p>
          <p>📞 +855 12 345 678</p>
          <p>✉️ info@wtccafe.com</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;