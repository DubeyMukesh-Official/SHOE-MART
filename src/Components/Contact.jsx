import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Name validation
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }

    if (name.trim().length < 2) {
      setError("Name must be at least 2 characters");
      return;
    }

    // Email validation
    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    // Message validation
    if (!message.trim()) {
      setError("Please enter your message");
      return;
    }

    if (message.trim().length < 10) {
      setError("Message must be at least 10 characters");
      return;
    }

    // Success
    setSuccess("Your message has been sent successfully!");

    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        {/* Header */}
        <div className="contact-header">
          <span className="section-label">GET IN TOUCH</span>

          <h2>Contact ShoeMart</h2>

          <p>
            Have a question? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-grid">

          {/* Contact Form */}
          <div className="contact-form-card">
            <h3>Send Us a Message</h3>

            {error && (
              <div className="contact-message contact-error">
                {error}
              </div>
            )}

            {success && (
              <div className="contact-message contact-success">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div className="contact-field">
                <label htmlFor="contactName">
                  Name
                </label>

                <input
                  id="contactName"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                />
              </div>

              {/* Email */}
              <div className="contact-field">
                <label htmlFor="contactEmail">
                  Email
                </label>

                <input
                  id="contactEmail"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                />
              </div>

              {/* Message */}
              <div className="contact-field">
                <label htmlFor="contactMessage">
                  Message
                </label>

                <textarea
                  id="contactMessage"
                  rows="5"
                  placeholder="Write your message..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError("");
                    setSuccess("");
                  }}
                />
              </div>

              <button
                type="submit"
                className="contact-submit"
              >
                Send Message
              </button>

            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info-card">

            <h3>Let's Talk</h3>

            <p className="contact-intro">
              We're here to help you find the perfect pair.
              Reach out to us through any of the options below.
            </p>

            {/* Email */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                ✉
              </div>

              <div>
                <span>Email</span>
                <strong>info@shoemart.com</strong>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                ☎
              </div>

              <div>
                <span>Phone</span>
                <strong>+91 97024 65977</strong>
              </div>
            </div>

            {/* Address */}
            <div className="contact-info-item">
              <div className="contact-info-icon">
                ⌖
              </div>

              <div>
                <span>Address</span>

                <strong>
                  Santacruz (West), Mumbai, 400054
                </strong>
              </div>
            </div>

            {/* Support Hours */}
            <div className="contact-hours">
              <strong>Customer Support</strong>

              <p>
                Monday - Saturday
                <br />
                9:00 AM - 7:00 PM
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}