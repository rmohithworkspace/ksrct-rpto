
import React, { useState } from 'react';
import '../styles/training-schedule.css';

const theoryDays = [
  {
    title: 'Aviation Regulations and Basic Flight Principles',
    topics: [
      'International rules, regulations, standards and practices',
      'Civil Aviation Requirements, AIPs and NOTAM',
      'Drone classification and categorisation',
      'Type certification of drones',
      'Drone Rules 2021',
      'Registration, sale and de-registration of drones',
      'Drone operations, safety precautions and restrictions',
      'Remote Pilot Certificate and drone insurance',
      'Fundamentals of flight and basic aerodynamics',
      'Take-off, flight and landing principles',
      'Flight manoeuvres, turns and circuit patterns',
      'Introduction to ATC operations and airspace structure',
      'No Drone Zones and flight restrictions',
      'Radio Telephony and communication with ATC',
      'Position and altitude reporting',
      'Flight planning and collision avoidance',
      'Rotorcraft operations, multirotor components and terminology',
      'Multirotor applications and flight performance'
    ]
  },
  {
    title: 'Weather, Equipment, Safety and Drone Data',
    topics: [
      'Standard atmosphere, air pressure and temperature',
      'Wind, moisture and cloud formation',
      'Icing and its effects',
      'Weather effects on RPAS operations',
      'Hazardous weather avoidance and METAR',
      'Maintenance of drones, flight control systems and ground stations',
      'Maintenance of batteries, payloads and ground equipment',
      'Scheduled servicing, equipment repair and fault rectification',
      'Drone emergencies and handling procedures',
      'Loss of C2 link, flyaways and loss of power',
      'Risk assessment and safety management',
      'Human performance and pilot incapacitation',
      'Fail-safe features and emergency response',
      'Types, parts, installation and utilisation of payloads',
      'Principles of observation and image interpretation',
      'Introduction to photogrammetry',
      'Types of image and video data',
      'Introduction to drone data analysis'
    ]
  }
];

const simulatorTopics = [
  'Introduction to flight simulator and familiarisation',
  'Simulator controls and control checks',
  'Pre-flight checks and take-off',
  'Cruise, approach, go-around and landing',
  'Post-flight checks',
  'Climbing, descending and turning manoeuvres',
  'Disorientation and recovery',
  'Circuit flying: rectangle, square, circle and orbit',
  'Figure-of-eight flying',
  'Gimbal controls: pan, tilt and zoom',
  'Night flying concepts',
  'Abnormal and emergency procedures'
];

const assemblyTopics = [
  'Introduction to multirotor drone components',
  'Drone assembly and de-assembly',
  'Integration of sub-sections and modules',
  'Propulsion system familiarisation',
  'Fault finding and rectification',
  'Repair, maintenance and documentation'
];

const practicalTopics = [
  'Introduction to the Digital Sky platform',
  'RPAS familiarisation and safety briefing',
  'Equipment setup and inspection',
  'Pre-flight and control checks',
  'Take-off, climbing, descending and maintaining height',
  'Basic flight controls: pitch, roll and yaw',
  'Disorientation and recovery',
  'Progress checks for multirotor flying',
  'Level turns in both directions',
  'Climbing and descending turns',
  'Left and right square circuit patterns',
  'Flying in circles and figure-of-eight patterns',
  'Mission planning and instrument flying',
  'Automated mission and flight concepts',
  'Night flying concepts',
  'Abnormal and emergency procedures'
];

function makeDays(category) {
  const isCombined = category === 'combined';
  const isMedium = category === 'medium';
  const practicalCategory = isMedium ? 'Medium' : 'Small';

  const days = [
    {
      title: 'Theory Classes',
      subtitle: 'Aviation Fundamentals',
      topics: theoryDays[0].topics
    },
    {
      title: 'Theory Classes',
      subtitle: 'Weather, Safety and Drone Systems',
      topics: theoryDays[1].topics
    },
    {
      title: 'Theory Examination and Simulator Training',
      subtitle: 'Assessment and Simulator Practice',
      topics: [
        'Written theory test based on the applicable drone category',
        ...simulatorTopics,
        ...assemblyTopics
      ]
    },
    {
      title: `${practicalCategory} Multirotor Practical Flying`,
      subtitle: 'Instructor-guided Flight Training',
      topics: practicalTopics.slice(0, 8)
    },
    {
      title: `${practicalCategory} Multirotor Flying and Final Test`,
      subtitle: 'Flight Manoeuvres and Assessment',
      topics: [
        ...practicalTopics.slice(8),
        'Final practical flying test for multirotor'
      ]
    }
  ];

  if (isCombined) {
    days.push(
      {
        title: 'Medium Multirotor Practical Flying',
        subtitle: 'Medium Category Flight Practice',
        topics: practicalTopics
      },
      {
        title: 'Medium Multirotor Flying and Final Test',
        subtitle: 'Medium Category Flight Assessment',
        topics: [
          ...practicalTopics,
          'Final practical flying test for multirotor'
        ]
      }
    );
  }

  return days;
}

export default function TrainingSchedule({
  id,
  title,
  duration,
  category,
  showHeader = true
}) {
  const days = makeDays(category);
  const [activeDay, setActiveDay] = useState(0);

  return (
    <div id={id} className="training-syllabus-card">
      
{showHeader && (
  <div className="training-syllabus-header">
  <div className="training-syllabus-title">
    <h3>{title}</h3>

    {category === "small" && (
      <span className="drone-weight">
        Weight with payload: &gt; 2 kg to 25 kg
      </span>
    )}

    {category === "medium" && (
      <span className="drone-weight">
        Weight with payload: &gt; 25 kg to 150 kg
      </span>
    )}
  </div>

  

  <span>{duration} Days</span>
  </div>
)}


      <div className="training-day-tabs">
        {days.map((day, index) => (
          <button
            key={index}
            type="button"
            className={activeDay === index ? 'active' : ''}
            onClick={() => setActiveDay(index)}
          >
            Day {index + 1}
          </button>
        ))}
      </div>

      <div className="training-day-content">
        <span className="training-day-label">
          DAY {activeDay + 1} OF {duration}
        </span>

        <h4>{days[activeDay].title}</h4>
        <p className="training-day-subtitle">
          {days[activeDay].subtitle}
        </p>

        <ul>
          {days[activeDay].topics.map((topic, index) => (
            <li key={index}>
              <span className="training-topic-check">✓</span>
              {topic}
            </li>
          ))}
        </ul>
      </div>

      <div className="training-day-indicators">
        {days.map((day, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show day ${index + 1}`}
            className={activeDay === index ? 'active' : ''}
            onClick={() => setActiveDay(index)}
          />
        ))}
      </div>
    </div>
  );
}
