
import React from 'react';
import '../styles/about.css';

export default function About() {
  const sections = [
    { label: 'About RPTO', id: 'about-rpto' },
    { label: 'Vision & Mission', id: 'vision-mission' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Public Disclosure', id: 'public-disclosure' },
    { label: 'Infrastructure', id: 'infrastructure' },
  ];

  return (
    <main className="about-page">

     

      {/* Secondary Section Navigation */}
      
<nav className="about-subnav">
  <div className="container about-subnav-container">
    {sections.map((section, index) => (
      <React.Fragment key={section.id}>
        <a href={`#${section.id}`}>
          {section.label}
        </a>

        {index !== sections.length - 1 && (
          <span className="about-subnav-separator">|</span>
        )}
      </React.Fragment>
    ))}
  </div>
</nav>


      <section id="about-rpto" className="about-intro-section about-anchor">
  <div className="container">
    <div className="about-section-heading">
      <h2>About RPTO</h2>
    </div>

    <div className="about-intro-content">
      <p>
        The Remote Pilot Training Organisation (RPTO) at K.S. Rangasamy
        College of Technology is established to provide structured training
        in remotely piloted aircraft systems. It focuses on developing
        theoretical knowledge, practical flying skills and awareness of
        safe drone operations through a structured training programme.
      </p>

      <p>
        5 TN Air Sqn Tech NCC, Salem, is the NCC Air Wing unit associated
        with this initiative. Through this collaboration, the unit brings
        NCC and drone training activities together, providing an opportunity
        to develop knowledge and practical skills in remotely piloted
        aircraft operations.
      </p>
    </div>
  </div>
</section>

      {/* Vision Mission Objectives */}
      <section id="vision-mission" className="about-vision-section about-anchor">
  <div className="container">
    <div className="about-section-heading">
      <span className="about-section-label">OUR DIRECTION</span>
      <h2>Vision & Mission</h2>
    </div>

    <div className="about-vmo-grid">
      <article className="about-vmo-card">
        <span>01</span>
        <h3>Our Vision</h3>
        <p>
          To develop pioneering drone technology and quality drone pilots
          to make India self-reliant for implementing the concept of
          “One Village One Drone System”, thereby ensuring that drone
          technology reaches the masses.
        </p>
      </article>

      <article className="about-vmo-card">
        <span>02</span>
        <h3>Our Mission</h3>
        <p>
          Our continuing mission is to generate the best-in-the-world
          Remote Pilot Instructors and Remote Pilots through the safest
          and highest-quality training, by following the rules and
          regulations of DGCA, Ministry of Civil Aviation,
          Government of India.
        </p>
      </article>
    </div>
  </div>
</section>

      
      {/* Achievements */}
      <section id="achievements" className="about-achievements-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">OUR PROGRESS</span>
            <h2>RPTO Achievements</h2>
            <p>
              Highlights, milestones and activities of our RPTO.
            </p>
          </div>

          <div className="about-achievement-list">

            <article className="about-achievement-item">
              <div className="about-achievement-image">
                <img src="/images/achievement-1.jpg" alt="Achievement 1" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 01</span>
                <h3>Our First Milestone</h3>
                <p>
                  A brief description of this achievement will be
                  added here. This section will highlight an important
                  milestone, event or accomplishment of our RPTO.
                </p>
              </div>
            </article>

            <article className="about-achievement-item reverse">
              <div className="about-achievement-image">
                <img src="/images/achievement-2.jpg" alt="Achievement 2" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 02</span>
                <h3>Another Proud Moment</h3>
                <p>
                  Details about this achievement will be added here,
                  along with the relevant event information and
                  photographs.
                </p>
              </div>
            </article>

            <article className="about-achievement-item">
              <div className="about-achievement-image">
                <img src="/images/achievement-3.jpg" alt="Achievement 3" />
              </div>
              <div className="about-achievement-content">
                <span>ACHIEVEMENT 03</span>
                <h3>Continuing Our Journey</h3>
                <p>
                  This space will describe another significant
                  achievement or activity of our RPTO.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* Mandatory Public Disclosure */}
      <section id="public-disclosure" className="about-disclosure-section about-anchor">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">
              OFFICIAL DOCUMENT
            </span>
            <h2>Mandatory Public Disclosure</h2>
            <p>
              Reference disclosure document for viewing.
            </p>
          </div>

          <div className="about-pdf-container">
            <iframe
              src="/documents/Mandatory-Public-Disclosure.pdf"
              title="Mandatory Public Disclosure PDF"
              width="100%"
              height="700"
            />

            <a
              href="/documents/Mandatory-Public-Disclosure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-pdf-button"
            >
              Open PDF in New Tab →
            </a>
          </div>
        </div>
      </section>

      
<section id="infrastructure" className="about-infrastructure-section about-anchor">
  <div className="container">
    <div className="about-section-heading">
      <span className="about-section-label">OUR FACILITIES</span>
      <h2>RPTO Infrastructure</h2>
      <p>
        Explore the facilities that support our remote pilot training activities.
      </p>
    </div>

    <div className="about-infrastructure-list">
      <article className="about-infrastructure-item">
        <div className="about-infrastructure-image">
          <img src="/images/infrastructure-classroom.jpg" alt="RPTO Classroom" />
        </div>
        <div className="about-infrastructure-content">
          <span>01</span>
          <h3>RPTO Classroom</h3>
          <p>Details about the RPTO classroom and its learning facilities will be added here.</p>
        </div>
      </article>

      <article className="about-infrastructure-item reverse">
        <div className="about-infrastructure-image">
          <img src="/images/infrastructure-flying-area.jpg" alt="Drone Flying Area" />
        </div>
        <div className="about-infrastructure-content">
          <span>02</span>
          <h3>Drone Flying Area</h3>
          <p>Details about the designated flying area and practical training facilities will be added here.</p>
        </div>
      </article>

      <article className="about-infrastructure-item">
        <div className="about-infrastructure-image">
          <img src="/images/infrastructure-simulator.jpg" alt="Simulator Training Facility" />
        </div>
        <div className="about-infrastructure-content">
          <span>03</span>
          <h3>Simulator Training Facility</h3>
          <p>Details about the simulator facility and training arrangements will be added here.</p>
        </div>
      </article>

      <article className="about-infrastructure-item reverse">
        <div className="about-infrastructure-image">
          <img src="/images/infrastructure-drone-equipment.jpg" alt="Drone Equipment" />
        </div>
        <div className="about-infrastructure-content">
          <span>04</span>
          <h3>Drone Equipment</h3>
          <p>Details about the drones and associated training equipment will be added here.</p>
        </div>
      </article>

      <article className="about-infrastructure-item">
        <div className="about-infrastructure-image">
          <img src="/images/infrastructure-practical-training.jpg" alt="Practical Training Facility" />
        </div>
        <div className="about-infrastructure-content">
          <span>05</span>
          <h3>Practical Training Facilities</h3>
          <p>Details about the practical training facilities will be added here.</p>
        </div>
      </article>
    </div>
  </div>
</section>


    </main>
  );
}
