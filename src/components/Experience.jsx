import { useState } from 'react';
import { motion } from 'framer-motion';
import { experience } from '../data';
import './Experience.css';

export default function Experience() {
  const [expanded, setExpanded] = useState(() =>
    Object.fromEntries(experience.map((item) => [item.company, item.current]))
  );

  const toggle = (company) => {
    setExpanded((prev) => ({ ...prev, [company]: !prev[company] }));
  };

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-label">Experience</div>
          <h2 className="section-title">Building products that people rely on</h2>
          <p className="section-copy">
            Professional journey crafting cross-platform applications with React Native, modern
            web technologies, and cloud infrastructure.
          </p>
        </motion.div>

        <div className="timeline">
          {experience.map((job, index) => {
            const isOpen = expanded[job.company];
            const visiblePoints = isOpen ? job.points : job.points.slice(0, 2);

            return (
              <motion.article
                key={job.company}
                className="card timeline-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <div className="timeline-meta">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="timeline-company">{job.company}</p>
                  </div>
                  <div className="timeline-period">
                    <span>{job.period}</span>
                    {job.current && <span className="tag current-tag">Current</span>}
                  </div>
                </div>

                <ul>
                  {visiblePoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {job.points.length > 2 && (
                  <button type="button" className="timeline-toggle" onClick={() => toggle(job.company)}>
                    {isOpen ? 'Show less' : `+ ${job.points.length - 2} more`}
                  </button>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
