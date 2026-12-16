
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/rpto-popup.css';

export default function RPTOEnquiryPopup({ onClose }) {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    location: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Submission integration will be connected later.
  };

  return (
    <div
  className="rpto-popup-overlay"
  onClick={onClose}
>
      <div
  className="rpto-popup"
  onClick={(event) => event.stopPropagation()}
>

        <button
  type="button"
  className="rpto-popup-close"
  aria-label="Close enquiry popup"
  onClick={onClose}
>
  ×
</button>

        <section className="rpto-popup-info">
          <div className="rpto-popup-info-content">
            <span className="rpto-popup-label">5 TN AIR SQN TECH NCC</span>
            <h2>Begin Your Drone Journey</h2>
            <p>
              Discover professional drone training through
              India's First NCC RPTO initiative.
            </p>

            <ul>
              <li>DGCA-aligned training</li>
              <li>Simulator and practical flying</li>
              <li>Small and medium multirotor courses</li>
              <li>Experienced remote pilot instructors</li>
            </ul>

            <Link to="/rpto/training-program">
              Explore Training →
            </Link>
          </div>
        </section>

        <section className="rpto-popup-form-panel">
          <span className="rpto-popup-form-label">GET IN TOUCH</span>
          <h2>Enquire Now</h2>
          <p>Share your details and our RPTO team can assist you.</p>

          <form onSubmit={handleSubmit}>
            <div className="rpto-popup-field">
              <label htmlFor="popup-name">Your Name *</label>
              <input
                id="popup-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="rpto-popup-field">
              <label htmlFor="popup-email">Email Address *</label>
              <input
                id="popup-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="rpto-popup-field">
              <label htmlFor="popup-phone">Phone Number *</label>
              <input
                id="popup-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="rpto-popup-field">
              <label htmlFor="popup-course">Training Category</label>
              <select
                id="popup-course"
                name="course"
                value={formData.course}
                onChange={handleChange}
              >
                <option value="">Select a course</option>
                <option value="Small Category">Small Category</option>
                <option value="Medium Category">Medium Category</option>
                <option value="Small + Medium Category">
                  Small + Medium Category
                </option>
              </select>
            </div>

            <div className="rpto-popup-field">
              <label htmlFor="popup-location">Your Location</label>
              <input
                id="popup-location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter your city"
              />
            </div>

            <div className="rpto-popup-field">
              <label htmlFor="popup-message">Message</label>
              <textarea
                id="popup-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="2"
                placeholder="Your enquiry..."
              />
            </div>

            <button type="submit" className="rpto-popup-submit">
              Submit Enquiry →
            </button>
          </form>
        </section>

      </div>
    </div>
  );
}
