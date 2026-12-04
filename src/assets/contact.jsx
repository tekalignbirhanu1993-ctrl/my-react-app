
import React from "react";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <h2>Find <span>Us</span></h2>
        <p>Visit Gubre Shoes and find your perfect pair.</p>
      </div>

      <div className="contact-card">
        <h3>📍 Our Location</h3>

        <p>
          At Gubrie Adebabay, go back toward Maygona.
          On the left side, enter 10 meters inside.
        </p>

        <p className="amharic">
          ከጉብሬ አደባባይ ወደ ማይጎና መመለሻ
          በግራ በኩል 10 ሜትር ገባ ብሎ።
        </p>

        <h3>👤 Contact Person: Teka (ተካ)</h3>

        <h3>📞 0945865098</h3>

        <a href="tel:+251945865098" className="btn primary-btn">
          Call Teka Now
        </a>

        <a
          href="https://wa.me/251945865098"
          target="_blank"
          rel="noreferrer"
          className="btn whatsapp-btn"
        >
          WhatsApp Teka
        </a>
      </div>
    </section>
  );
}

export default Contact;
