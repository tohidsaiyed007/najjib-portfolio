import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const text = `Hello Najib Ahmed!

Name: ${formData.name}
Email: ${formData.email}

Message: ${formData.message}`;

    const whatsappURL = `https://wa.me/919784721439?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");

  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        <div className="contact-heading">

          <span>GET IN TOUCH</span>

          <h2>
            Let's Work
            <br />
            <i>Together.</i>
          </h2>

          <p>
            Have a project in mind or looking for
            a dedicated designer? Let's connect
            and create something amazing.
          </p>

        </div>

        <div className="contact-grid">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">

            <div className="contact-info-item">
              <span>01 / PHONE</span>
              <h3>+91 97847 21439</h3>
              <a href="tel:+919784721439">Call Now ↗</a>
            </div>

            <div className="contact-info-item">
              <span>02 / LOCATION</span>
              <h3>Jhunjhunu, Rajasthan</h3>
              <p>India</p>
            </div>

            <div className="contact-info-item">
              <span>03 / AVAILABILITY</span>
              <h3>Open To Opportunities</h3>
              <p>Available for professional work</p>
            </div>

            <a
              href="https://wa.me/919784721439"
              target="_blank"
              rel="noreferrer"
              className="contact-whatsapp"
            >
              Chat on WhatsApp ↗
            </a>

          </div>

          {/* CONTACT FORM */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <h3>Send Me a Message</h3>

            <div className="contact-input-group">

              <label>Your Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="contact-input-group">

              <label>Your Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="contact-input-group">

              <label>Your Message</label>

              <textarea
                name="message"
                placeholder="Write your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />

            </div>

            <button type="submit">
              Send Message <span>↗</span>
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};

export default Contact;