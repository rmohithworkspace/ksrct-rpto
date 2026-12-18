
import React from 'react';
import '../styles/infrastructure.css';

const facilityGroups = [
  {
    id: 'classroom-simulator',
    title: 'Classroom & Simulator',
    facilities: [
      'RPTO Classroom',
      'Simulator Training Facility',
    ],
  },
  {
    id: 'practicals-flying',
    title: 'Practicals & Flying Area',
    facilities: [
      'Practical Training',
      'Drone Flying Area',
    ],
  },
  {
    id: 'equipment-battery',
    title: 'Drone Equipment & Battery Storage',
    facilities: [
      'Drone Equipment',
      'Battery Storage Facilities',
    ],
  },
  {
    id: 'additional-facilities',
    title: 'Additional Facilities',
    facilities: [
      'Additional Facilities',
    ],
  },
];

export default function Infrastructure() {
  return (
    <main className="infrastructure-page">
      <section className="infrastructure-intro">
        <div className="container">
          <span className="infrastructure-label">OUR FACILITIES</span>
          <h1>RPTO Infrastructure</h1>
          <p>
            Explore the infrastructure and facilities of our Remote Pilot
            Training Organisation.
          </p>
        </div>
      </section>

      <nav className="infrastructure-subnav">
        <div className="container infrastructure-subnav-container">
          {facilityGroups.map((group, index) => (
            <React.Fragment key={group.id}>
              <a href={`#${group.id}`}>{group.title}</a>
              {index !== facilityGroups.length - 1 && (
                <span>|</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </nav>

      <div className="container infrastructure-gallery">
        {facilityGroups.map((group, index) => (
          <section
            id={group.id}
            className="infrastructure-gallery-section"
            key={group.id}
          >
            <h2>{group.title}</h2>

            <div className="infrastructure-image-grid">
              {group.facilities.map((facility, facilityIndex) => (
                <article
                  className="infrastructure-gallery-item"
                  key={facility}
                >
                  <div className="infrastructure-image-placeholder">
                    <span>Image will be added</span>
                  </div>
                  <p>{facility}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
