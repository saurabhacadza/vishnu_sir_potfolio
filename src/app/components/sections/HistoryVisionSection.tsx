import { motion } from 'framer-motion'
import Image from 'next/image'

const points = [
  {
    title: 'The challenge',
    text: 'When topics move too quickly, students can reach exams without a clear grasp of the ideas behind them.',
  },
  {
    title: 'Our approach',
    text: 'Build understanding step by step, then strengthen it through purposeful practice and reflection.',
  },
  {
    title: 'The vision',
    text: 'Students build conceptual clarity, think independently, analyse unfamiliar questions, and solve problems with confidence.',
  },
]

export default function HistoryVisionSection() {
  return (
    <section id="history" className="history section section-theme">
      <div className="container history-grid">
        <motion.div
          className="history-copy section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, margin: '-120px' }}
        >
          <div className="section-divider" aria-hidden="true" />
          <div className="history-eyebrow">
            History &amp; Vision
          </div>
          <h2 className="history-title">Built on Conceptual Depth</h2>
          <p className="history-vision">
            A learning experience that helps students understand concepts, practise with purpose, and become confident, independent problem-solvers.
          </p>
          <Image
            className="history-illustration"
            src="/images/conceptual-depth-illustration.png"
            alt="A student builds understanding step by step, from an open book to a bright idea"
            width={1774}
            height={887}
            sizes="(max-width: 768px) 90vw, 460px"
          />
        </motion.div>

        <motion.div
          className="history-timeline"
          aria-label="Our learning philosophy"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-140px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.2,
              },
            },
          }}
        >
          <div className="history-line" />
          {points.map((item) => (
            <motion.div
              key={item.title}
              className="history-point"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
              }}
            >
              <div className="history-dot" />
              <div className="history-content">
                <div className="history-point-title">{item.title}</div>
                <p>{item.text}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
