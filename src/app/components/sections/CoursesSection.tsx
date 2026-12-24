'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

type Course = {
  level: string
  desc: string
  image?: string
}

type Subject = 'Mathematics' | 'Physics' | 'Chemistry' | 'Biology'

const coursesData: Record<Subject, Course[]> = {
  Mathematics: [
    { level: 'Grade 9 & 10', desc: 'Foundation building in algebra, geometry, and trigonometry', image: '/images/course/9_10_maths.jpeg' },
    { level: 'Grade 11 & 12', desc: 'Advanced topics: Calculus, Vectors, Probability', image: '/images/course/11_12_maths.jpeg' },
    { level: 'JEE Main Mathematics', desc: 'Concept review and problem practice for JEE Main Mathematics', image: '/images/course/jee_mains_maths.jpeg' },
    { level: 'JEE Advanced Mathematics', desc: 'Advanced problem solving for JEE Advanced Mathematics', image: '/images/course/jee_advanced_maths.jpeg' },
    { level: 'AP Calculus AB & BC', desc: 'AP Calculus AB and BC aligned with the US curriculum', image: '/images/course/AP_calculus.jpeg' },
    { level: 'SAT Mathematics & International Curricula', desc: 'SAT Mathematics and international curriculum support', image: '/images/course/SAT.jpeg' },
  ],
  Physics: [
    { level: 'Grade 9 & 10 Physics', desc: 'Build foundations in motion, energy, forces, light, and electricity', image: '/images/course/physics-grade-9-10.png' },
    { level: 'Grade 11 & 12 Physics', desc: 'Develop concepts across mechanics, waves, electricity, and modern physics', image: '/images/course/physics-grade-11-12.png' },
    { level: 'JEE Main Physics', desc: 'Concept review and structured problem practice for JEE Main Physics', image: '/images/course/physics-jee-main.png' },
    { level: 'JEE Advanced Physics', desc: 'Advanced multi concept problem solving for JEE Advanced Physics', image: '/images/course/physics-jee-advanced.png' },
  ],
  Chemistry: [
    { level: 'Grade 9 & 10 Chemistry', desc: 'Build foundations in matter, reactions, atoms, and the periodic table', image: '/images/course/chemistry-grade-9-10.png' },
    { level: 'Grade 11 & 12 Chemistry', desc: 'Study physical, organic, and inorganic chemistry with problem practice', image: '/images/course/chemistry-grade-11-12.png' },
    { level: 'JEE Main Chemistry', desc: 'Concept review and structured problem practice for JEE Main Chemistry', image: '/images/course/chemistry-jee-main.png' },
    { level: 'JEE Advanced Chemistry', desc: 'Advanced problem solving across physical, organic, and inorganic chemistry', image: '/images/course/chemistry-jee-advanced.png' },
  ],
  Biology: [
    { level: 'Grade 9 & 10', desc: 'Cell biology, genetics, ecology foundations', image: '/images/course/9-10_biology.jpeg' },
    { level: 'Grade 11 & 12', desc: 'Advanced anatomy, physiology, genetics', image: '/images/course/11-12_bilogy.jpeg' },
    { level: 'NEET (UG)', desc: 'NEET Biology preparation with concept review and exam practice', image: '/images/course/NEET_ug.jpeg' },
    { level: 'International Biology Curricula', desc: 'Biology curriculum support for Australia, UK, and US programmes', image: '/images/course/Internationa_bilog.jpeg' },
  ],
};

const subjects = Object.keys(coursesData) as Subject[];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const tabVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: 10, transition: { duration: 0.2 } },
};

const courseVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function CoursesSection() {
  const [activeTab, setActiveTab] = useState<Subject>('Mathematics');

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, subject: Subject) => {
    const currentIndex = subjects.indexOf(subject);
    let nextIndex: number;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % subjects.length;
        break;
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + subjects.length) % subjects.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = subjects.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextSubject = subjects[nextIndex];
    setActiveTab(nextSubject);
    event.currentTarget.parentElement
      ?.querySelector<HTMLElement>(`#course-tab-${nextSubject.toLowerCase()}`)
      ?.focus();
  };

  return (
    <section id="courses" className="courses-section">
      <div className="courses-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h2>Our Courses</h2>
          <p>Tailored pathways for every student and curriculum</p>
        </motion.div>

        <motion.div
          className="course-tabs"
          role="tablist"
          aria-label="Course subjects"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {subjects.map((subject) => (
            <button
              key={subject}
              onClick={() => setActiveTab(subject)}
              onKeyDown={(event) => handleTabKeyDown(event, subject)}
              type="button"
              role="tab"
              id={`course-tab-${subject.toLowerCase()}`}
              aria-selected={activeTab === subject}
              aria-controls="course-panel"
              tabIndex={activeTab === subject ? 0 : -1}
              className={`tab-button ${activeTab === subject ? 'active' : ''}`}
            >
              {subject}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="courses-grid"
            id="course-panel"
            role="tabpanel"
            aria-labelledby={`course-tab-${activeTab.toLowerCase()}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
          >
            {coursesData[activeTab].map((course, index) => (
              <motion.div
                key={course.level}
                className="course-card course-card--refined"
                variants={courseVariants}
              >
                {course.image && (
                  <div className="course-card__media">
                    <Image src={course.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" />
                  </div>
                )}
                <div className="course-card__body">
                  <span className="course-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="course-level">{course.level}</h3>
                  <p className="course-desc">{course.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="courses-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <p>Not sure which course is right for you?</p>
          <a
            className="btn-primary"
            href="/contact"
          >
            Enquire About Courses
          </a>
        </motion.div>
      </div>
    </section>
  );
}
