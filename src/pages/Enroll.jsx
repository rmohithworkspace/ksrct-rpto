
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/enroll.css';

export default function Enroll() {
    const GOOGLE_FORM_URL = '';
  
const courses = [
  {
    number: '01',
    title: 'Small Category Drone Pilot Course',
    category: 'SMALL CATEGORY',
    duration: '5 Days',
    subtitle:
      'Professional training in small category remotely piloted aircraft operations.',
    curriculum: [
  'Day 1: Theory Classes',
  'Day 2: Theory Classes',
  'Day 3: Theory Examination, Simulator Training and Simulator Examination',
  'Day 4: Small Drone Flying',
  'Day 5: Small Drone Flying and Flying Test',
],
    fees: {
  amount: '₹12,000',
},
  },
  {
    number: '02',
    title: 'Medium Category Drone Pilot Course',
    category: 'MEDIUM CATEGORY',
    duration: '5 Days',
    subtitle:
      'Professional training in medium category remotely piloted aircraft operations.',
    curriculum: [
  'Day 1: Theory Classes',
  'Day 2: Theory Classes',
  'Day 3: Theory Examination, Simulator Training and Simulator Examination',
  'Day 4: Medium Drone Flying',
  'Day 5: Medium Drone Flying and Flying Test',
],
    fees: {
  amount: '₹17,000',
},
  },
  {
    number: '03',
    title: 'Small + Medium Category Drone Pilot Course',
    category: 'COMBINED CATEGORY',
    duration: '7 Days',
    subtitle:
      'Combined training programme covering small and medium drone operations.',
    curriculum: [
  'Day 1: Theory Classes',
  'Day 2: Theory Classes',
  'Day 3: Theory Examination, Simulator Training and Simulator Examination',
  'Day 4: Small Drone Flying',
  'Day 5: Small Drone Flying and Flying Test',
  'Day 6: Medium Drone Flying',
  'Day 7: Medium Drone Flying and Flying Test',
],
    fees: {
  amount: '₹24,000',
},
  },
];


  return (
    <main className="enroll-page">

      {/* Secondary Section Navigation */}

{/* Secondary Section Navigation */}
<nav className="enroll-subnav">
  <div className="container enroll-subnav-container">
    {[
      ['Eligibility Criteria', 'eligibility'],
      ['Registration Requirements', 'requirements'],
      ['Courses & Fees', 'courses'],
      ['Register Now', 'courses'],
    ].map(([label, id], index, items) => (
      <React.Fragment key={label}>
        <a href={`#${id}`}>{label}</a>

        {index !== items.length - 1 && (
          <span className="enroll-subnav-separator">|</span>
        )}
      </React.Fragment>
    ))}
  </div>
</nav>


{/* Eligibility Criteria */}
{/* Eligibility Criteria */}
<section id="eligibility" className="enroll-eligibility-section">
  <div className="container">
    <div className="enroll-heading">
      <h2>Eligibility Criteria</h2>
      <p>Check the eligibility requirements before applying for RPTO training.</p>
    </div>

    <div className="enroll-notice">
      <strong>Eligibility to Apply</strong>
      <p>
        Minimum 18 years of age, shall have knowledge of English,
        and must have passed the 10th class or its equivalent examination.
      </p>
    </div>
  </div>
</section>

{/* Requirements */}
{/* Requirements for Registration */}
<section id="requirements" className="enroll-requirements-section">
  <div className="container">
    <div className="enroll-heading">
      <h2>Requirements for Registration</h2>
      <p>Keep the following documents ready before filling out the online application form.</p>
    </div>

    <div className="enroll-notice">
      <ul>
        <li>Passport (Required)</li>
        <li>Scanned copy of passport-size photograph</li>
        <li>Scanned copy of Aadhaar ID</li>
        <li>Scanned copy of ID proof (PAN Card / Voter ID / Driving License)</li>
        <li>Scanned copy of 10th pass certificate or mark sheet</li>
        <li>Scanned copy of higher qualification certificate</li>
        <li>Scanned copy of College ID card (only for student category)</li>
        <li>Scanned copy of Bonafide certificate (only for student category)</li>
      </ul>
    </div>
  </div>
</section>

      
{/* Course Selection */}
<section id="courses" className="enroll-courses-section">
  <div className="container">

    <div className="enroll-heading">
      <span className="enroll-section-label">OUR TRAINING PROGRAMMES</span>
      <h2>Choose Your Training Category</h2>
      <p>
        Explore our training programmes, curriculum and fee structure.
      </p>
    </div>

    <div className="enroll-course-grid">
      {courses.map((course) => (
        <article className="enroll-course-card" key={course.number}>

          {/* Course Header */}
          <div className="enroll-card-header">
            <div className="enroll-card-topline">
              <span className="enroll-course-number">
                {course.number}
              </span>

              <span className="enroll-course-category">
                {course.category}
              </span>
            </div>

            <h3>{course.title}</h3>

            <p>{course.subtitle}</p>

            <span className="enroll-duration">
              {course.duration} Programme
            </span>
          </div>

          {/* Course Curriculum */}
          <div className="enroll-card-body">
            <h4>Training Curriculum</h4>

            <ul className="enroll-curriculum-list">
              {course.curriculum.map((item, index) => (
                <li key={index}>
  <span>{item}</span>
</li>
              ))}
            </ul>

            {/* Course Fees */}
            <div className="enroll-fee-section">
  <h4>Course Fee</h4>

  <div className="enroll-fee-box">
    <strong>{course.fees.amount}</strong>
  </div>

  <p className="enroll-fee-note">
  18% GST and accommodation charges are additional.
</p>
</div>

            {/* Registration Button */}
            <a
              href={GOOGLE_FORM_URL || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={`enroll-register-button ${!GOOGLE_FORM_URL ? 'disabled' : ''}`}
              onClick={(event) => {
                if (!GOOGLE_FORM_URL) event.preventDefault();
              }}
            >
              Register for This Course →
            </a>

          </div>
        </article>
      ))}
    </div>

  </div>
</section>


    </main>
  );
}
