import { motion } from 'framer-motion'

const framework = [
  'Conceptual clarity from basics',
  'Logical step-by-step explanations',
  'Progressive difficulty',
  'Error analysis & misconceptions',
  'Reinforcement through application',
]

const subjectFocus = [
  { subject: 'Mathematics', points: ['Build logic through worked derivations', 'Practise multi-step problem solving', 'Apply concepts to board and entrance questions'] },
  { subject: 'Physics', points: ['Understand concepts through models and diagrams', 'Practise numerical and multi-step problems', 'Apply principles to school and entrance questions'] },
  { subject: 'Chemistry', points: ['Connect concepts across core chemistry topics', 'Practise reactions, reasoning, and calculations', 'Apply learning to school and entrance questions'] },
  { subject: 'Biology', points: ['Map concepts with curriculum-aligned terminology', 'Use diagrams and process flows to support recall', 'Practise application and case-based questions'] },
]

const teachingHighlights = [
  'Adaptive practice',
  'Doubt support',
  'Exam practice',
  'Revision planning',
];

const teachingImage = '/images/methodology-four-subjects.png';

const sectionHeaderVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

const badgesContainerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const badgeVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + index * 0.04, duration: 0.45 },
  }),
};

const cardListVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.16, delayChildren: 0.25 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const visualVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function TeachingMethodologySection() {
  return (
    <section id="methodology" className="teaching section section-theme">
      <div className="container teaching-shell">
        <motion.div
          className="teaching-header section-header"
          variants={sectionHeaderVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
        >
          <h2 className="teaching-title">Teaching Methodology</h2>
          <p className="teaching-subtitle">A common framework, tuned by subject depth.</p>
          <div className="section-divider" aria-hidden="true" />
          <motion.div
            className="teaching-badges"
            variants={badgesContainerVariants}
          >
            {teachingHighlights.map((h, index) => (
              <motion.span
                key={h}
                className="teaching-badge"
                variants={badgeVariants}
                custom={index}
              >
                {h}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        <div className="teaching-layout">
          <motion.div
            className="teaching-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-140px' }}
            variants={cardListVariants}
          >
            <motion.div className="teaching-card teaching-grid" variants={cardVariants}>
              <div className="teaching-block">
                <h3 className="teaching-block-title">Common Framework</h3>
                <ul className="teaching-list">
                  {framework.map((item) => (
                    <li key={item}>
                      <span className="teaching-dot" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div className="teaching-card teaching-grid" variants={cardVariants}>
              <div className="teaching-block teaching-block--split">
                <h3 className="teaching-block-title">Subject-wise Focus</h3>
                <div className="teaching-subgrid">
                  {subjectFocus.map(({ subject, points }) => (
                    <div className="teaching-subcol" key={subject}>
                      <details className="teaching-subject-mobile" name="teaching-subject">
                        <summary>{subject}</summary>
                        <ul className="teaching-list teaching-list--tight">
                          {points.map((item) => (
                            <li key={item}><span className="teaching-line" aria-hidden="true" /><span>{item}</span></li>
                          ))}
                        </ul>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="teaching-visual"
            variants={visualVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-140px' }}
          >
            <div className="teaching-visual__frame">
              <a href={teachingImage} target="_blank" rel="noopener noreferrer" aria-label="Open the teaching methodology illustration at full size in a new tab">
              <img
                src={teachingImage}
                alt="Common learning framework with examples from mathematics, physics, chemistry, and biology"
                width={1679}
                height={937}
                className="teaching-visual__img"
                loading="lazy"
                decoding="async"
              />
              </a>
              <a href={teachingImage} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', marginTop: '8px', fontSize: '14px', color: 'var(--text-primary)' }}>View illustration full size (opens in a new tab) ↗</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
