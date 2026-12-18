
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/enroll.css';
import { GraduationCap, FileCheck, AlertCircle } from 'lucide-react';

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
  ['Eligibility & Requirements', 'eligibility'],
  ['Courses & Fees', 'courses'],
  ['Register Now', 'register-now'],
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



<section id="eligibility" className="enroll-section">
  <div className="container">
    <div className="enroll-requirements-heading">
      <span>ADMISSION INFORMATION</span>
      <h2>Eligibility & Registration Requirements</h2>
      <p>
        Please ensure that you meet the eligibility criteria
        and carry all the required documents.
      </p>
    </div>

    <div className="enroll-info-grid">
      <div className="enroll-info-card">
        <div className="enroll-info-title">
          <div className="enroll-info-icon">
            <GraduationCap size={28} strokeWidth={1.7} />
          </div>
          <h3>Eligibility Criteria</h3>
        </div>

        <ul>
          <li>Minimum age: 18 years.</li>
          <li>Basic knowledge of English.</li>
          <li>Passed 10th standard or equivalent.</li>
        </ul>
      </div>

      <div className="enroll-info-card">
        <div className="enroll-info-title">
          <div className="enroll-info-icon">
            <FileCheck size={28} strokeWidth={1.7} />
          </div>
          <h3>Required Documents</h3>
        </div>

        <ul>
          <li>Passport-size photograph.</li>
          <li>Aadhaar Card.</li>
          <li>Any one valid ID proof.</li>
          <li>10th standard certificate.</li>
          <li>Higher qualification certificate, if applicable.</li>
        </ul>
      </div>
    </div>

    <div className="enroll-document-notice">
      <AlertCircle size={22} />
      <div>
        <strong>Important Notice</strong>
        <p>
          Candidates must bring all the above-mentioned original
          documents in person at the time of registration and verification.
        </p>
      </div>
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

           <div className="enroll-curriculum-list">
  {course.curriculum.map((item, index) => {
    const [day, ...description] = item.split(':');

    return (
      <div className="enroll-curriculum-item" key={index}>
        <span className="enroll-day-label">{day}</span>
        <span className="enroll-day-description">
          {description.join(':').trim()}
        </span>
      </div>
    );
  })}
</div>

            {/* Course Fees */}
            <div className="enroll-fee-section">
  <h4>Course Fee</h4>

  <div className="enroll-fee-display">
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

{/* Register Now Section */}
<section id="register-now" className="enroll-register-section">
  <div className="container">
    <div className="enroll-register-content">
      <div>
        <span className="enroll-section-label">TAKE THE NEXT STEP</span>
        <h2>Start Your Career as a Drone Pilot</h2>
        <p>
          Ready to begin your drone pilot training?
          Register now and take the first step towards becoming
          a certified remote pilot.
        </p>
      </div>

      <div className="enroll-register-actions">
        <a
          href={GOOGLE_FORM_URL || undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`enroll-now-button ${!GOOGLE_FORM_URL ? 'disabled' : ''}`}
          onClick={(event) => {
            if (!GOOGLE_FORM_URL) event.preventDefault();
          }}
        >
          Enroll Now →
        </a>

        <a href="#help-desk" className="enroll-contact-button">
          Contact Us
        </a>
      </div>
    </div>
  </div>
</section>

</main>
  );
}
