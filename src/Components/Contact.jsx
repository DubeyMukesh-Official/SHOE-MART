import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center mb-4">Contact Us</h2>
        <div className="row justify-content-center">
          {/* Contact Form */}
          <div className="col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert("Message sent successfully!");
                  }}
                >
                  <div className="mb-3">
                    <label htmlFor="contactName" className="form-label">
                      Name
                    </label>
                    <input
                      type="text"
                      id="contactName"
                      className="form-control"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="contactEmail" className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      id="contactEmail"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="contactMessage" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contactMessage"
                      className="form-control"
                      rows="5"
                      placeholder="Type your message"
                      required
                    ></textarea>
                  </div>

                  {/* ✅ Fixed Blue Button */}
                  <button type="submit" className="btn btn-primary w-100">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-md-5 mt-4 mt-md-0">
            <div className="p-4 bg-light rounded shadow-sm h-100">
              <h5>Email</h5>
              <p>info@shoemart.com</p>

              <h5>Phone</h5>
              <p>+91 97024 65977</p>

              <h5>Address</h5>
              <p>Santacruz (West), Mumbai, 400054</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
