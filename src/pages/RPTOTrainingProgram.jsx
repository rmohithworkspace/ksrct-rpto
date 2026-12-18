
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/training-program.css';
import '../styles/rpto-home.css';
import TrainingSchedule from "../components/TrainingSchedule";
import {
  GraduationCap,
  Award,
  Gamepad2,
  ShieldCheck
} from 'lucide-react';

export default function TrainingProgram() {
  const [activeCategory, setActiveCategory] = useState('small');
  const scheduleRef = useRef(null);

const openSchedule = (category) => {
  setActiveCategory(category);

  setTimeout(() => {
    scheduleRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, 100);
};
  const sections = [
  { label: 'Course Categories', id: 'course-categories' },
  { label: 'Day-wise Syllabus', id: 'day-wise-syllabus' },
  { label: 'Why Choose Our RPTO?', id: 'why-choose-us' },
];
    
const features = [
  {
    title: 'Professional Drone Training',
    description:
      'Structured training to develop the knowledge and practical skills required for remote pilot operations.',
    icon: GraduationCap,
  },
  {
    title: 'Experienced Instructors',
    description:
      'Learn under the guidance of qualified instructors and experienced aviation professionals.',
    icon: Award,
  },
  {
    title: 'Practical Learning',
    description:
      'Understand drone operations through practical exposure, demonstrations and structured learning.',
    icon: Gamepad2,
  },
  {
    title: 'NCC Initiative',
    description:
      'An initiative of 5 TN Air Sqn Tech NCC at K.S. Rangasamy College of Technology.',
    icon: ShieldCheck,
  },
];

  const courses = [
  {
    title: 'Small Category',
    duration: '5 Days',
    description:
      'Training programme covering theory, simulator training and practical small drone flying.',
    scheduleId: 'small-schedule',
  },
  {
    title: 'Medium Category',
    duration: '5 Days',
    description:
      'Training programme covering theory, simulator training and practical medium drone flying.',
    scheduleId: 'medium-schedule',
  },
  {
    title: 'Small + Medium Category',
    duration: '7 Days',
    description:
      'Combined training programme covering small and medium drone operations.',
    scheduleId: 'combined-schedule',
  },
];

  return (
    <main className="training-program-page">
      
{/* Training Program Secondary Navigation */}

<nav className="training-subnav">
  <div className="container training-subnav-container">
    {sections.map((section) => (
      <React.Fragment key={section.id}>
        <a href={`#${section.id}`}>
          {section.label}
        </a>

        <span className="training-subnav-separator">|</span>
      </React.Fragment>
    ))}

    <a href="/rpto/enroll">Enroll Now</a>
  </div>
</nav>



      <section id="course-categories" className="training-courses-section">
      
        <div className="container">

          <div className="training-page-heading">
            <h2>Our Training Categories</h2>
            <p>
              Choose the training category that suits your requirements.
            </p>
          </div>

          <div className="training-course-grid">
            {courses.map((course) => (
            <button
  type="button"
  className="training-course-card"
  key={course.title}
  onClick={() => {
    const category =
      course.scheduleId === 'small-schedule'
        ? 'small'
        : course.scheduleId === 'medium-schedule'
        ? 'medium'
        : 'combined';

    openSchedule(category);
  }}
>
  <h3>{course.title}</h3>

  <div className="training-course-duration">
    {course.duration}
  </div>

  <p>{course.description}</p>

  <span className="training-course-link">
    View Training Schedule →
  </span>
</button>
            ))}
          </div>

        </div>
      </section>

      


<section
  id="day-wise-syllabus"
  className="training-schedule-section"
  ref={scheduleRef}
>
  <div className="container">
    <div className="training-page-heading">
      <h2>Day-wise Training Schedule</h2>
      <p>Explore the syllabus for each training category.</p>
    </div>

    
{/* Training Category Tabs */}
<div className="training-category-tabs">
  <button
    className={activeCategory === 'small' ? 'active' : ''}
    onClick={() => setActiveCategory('small')}
  >
    Small Category
  </button>

  <button
    className={activeCategory === 'medium' ? 'active' : ''}
    onClick={() => setActiveCategory('medium')}
  >
    Medium Category
  </button>

  <button
    className={activeCategory === 'combined' ? 'active' : ''}
    onClick={() => setActiveCategory('combined')}
  >
    Small + Medium Category
  </button>
</div>

{/* Selected Training Schedule */}
{activeCategory === 'small' && (
  <TrainingSchedule
  key={activeCategory}
    id="small-schedule"
    title="Small Category Training"
    duration={5}
    category="small"
    showHeader={true}
  />
)}

{activeCategory === 'medium' && (
  <TrainingSchedule
  key={activeCategory}
    id="medium-schedule"
    title="Medium Category Training"
    duration={5}
    category="medium"
    showHeader={true}
  />
)}

{activeCategory === 'combined' && (
  <TrainingSchedule
  key={activeCategory}
    id="combined-schedule"
    title="Small + Medium Category Training"
    duration={7}
    category="combined"
    showHeader={true}
  />
)}


    <div className="training-syllabus-note">
      <strong>Syllabus Reference:</strong> DGCA Drone Training Circular 02 of 2022
    </div>
  </div>
</section>


<section id="why-choose-us" className="rpto-why-section">
  <div className="container">

    <div className="rpto-why-heading">
      <h2>Why Choose Our RPTO?</h2>
      <p>Building practical knowledge and responsible drone pilots.</p>
    </div>

    <div className="rpto-feature-grid">
      {features.map((feature) => (
        <div className="rpto-feature-card" key={feature.title}>

          <div className="rpto-feature-icon">
  <feature.icon size={34} strokeWidth={1.5} />
</div>

<h3>{feature.title}</h3>
<p>{feature.description}</p>
        </div>
      ))}
    </div>

  </div>
</section>



      <section className="training-enroll-section">
        <div className="container">
          <h2>Ready to Begin Your Training?</h2>
          <p>Explore the enrolment process for our RPTO courses.</p>
          <Link to="/rpto/enroll">
            Enroll Now →
          </Link>
        </div>
      </section>

    </main>
  );
}
