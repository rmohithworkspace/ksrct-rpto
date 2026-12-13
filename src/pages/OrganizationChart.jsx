
import React from 'react';
import '../styles/organization-chart.css';

export default function OrganizationChart() {
  const instructors = [
    {
      name: 'Gp Capt Anil Kumar Tiwari',
      image: '/images/instructor-anil-kumar-tiwari.jpg',
    },
    {
      name: 'Fg Offr Sachithraa R',
      image: '/images/instructor-sachithraa.jpg',
    },
    {
      name: 'Aditi Gupta',
      image: '/images/instructor-aditi-gupta.jpg',
    },
  ];

  return (
    <main className="organization-page">
      <section className="organization-chart-wrapper">
        <div className="organization-college-heading">
          <h2>K.S.RANGASAMY COLLEGE OF TECHNOLOGY</h2>
          <p>Autonomous | Tiruchengode</p>
        </div>

        <div className="organization-rpto-banner">
          <h2>5 TN AIR SQN NCC</h2>
          <h3>Remote Pilot Training Organisation (RPTO)</h3>
          <p>(India's First NCC RPTO)</p>
        </div>

        <div className="organization-leadership">
          <article className="organization-person-card">
            <img src="/images/director.jpg" alt="Director" />
            <div>
              <span>HEAD OF ORGANISATION (HOO) / DIRECTOR</span>
              <h3>Wg Cdr Kalaiselvan M R</h3>
            </div>
          </article>

          <div className="organization-connector-down">↓</div>

          <article className="organization-person-card">
            <img src="/images/accountable-manager.jpg" alt="Accountable Manager" />
            <div>
              <span>ACCOUNTABLE MANAGER</span>
              <h3>Hari Prasad Sekar</h3>
            </div>
          </article>

          <div className="organization-connector-down">↓</div>

          <article className="organization-person-card">
            <img src="/images/admin-staff.jpg" alt="Admin Staff" />
            <div>
              <span>ADMIN STAFF</span>
              <h3>Sqn Ldr Sadasivam V R</h3>
            </div>
          </article>

          <div className="organization-connector-down">↓</div>

          
<div className="organization-rpi-heading">
  <h3>RPIs</h3>
  <span>REMOTE PILOT INSTRUCTORS</span>
</div>
</div>
<div className="organization-instructor-connector"></div>

<div className="organization-instructors">
  {instructors.map((instructor) => (
    <article
      className="organization-instructor-card"
      key={instructor.name}
    >
      <img src={instructor.image} alt={instructor.name} />
      <span>REMOTE PILOT INSTRUCTOR</span>
      <h3>{instructor.name}</h3>
    </article>
  ))}
</div>

      </section>
    </main>
  );
}
