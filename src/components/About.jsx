import { motion } from 'framer-motion';
import { profile, achievements, education } from '../data';
import './About.css';

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-label">About</div>
          <h2 className="section-title">Engineer by trade, craftsman by choice</h2>
          <p className="section-copy">
            I build mobile experiences that feel native, fast, and reliable.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.article
            className="card about-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <h3>What I do</h3>
            <p>{profile.about}</p>
          </motion.article>

          <motion.article
            className="card about-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h3>Currently exploring</h3>
            <p>{profile.exploring}</p>
          </motion.article>

          <motion.article
            className="card about-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <h3>How I work</h3>
            <p>{profile.howIWork}</p>
          </motion.article>

          <motion.article
            className="card about-side"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="about-stat">
              <strong>{profile.appsShipped}</strong>
              <span>apps shipped across healthcare, auto, crypto & hardware</span>
            </div>
            <div className="about-meta">
              <p>
                <strong>Based in</strong>
                {profile.location}
              </p>
              <p>
                <strong>Open to</strong>
                Remote roles & select on-site collaborations
              </p>
            </div>
            <div className="about-list">
              <h4>Education</h4>
              {education.map((item) => (
                <div key={item.degree}>
                  <strong>{item.degree}</strong>
                  <span>
                    {item.school} · {item.period}
                  </span>
                </div>
              ))}
            </div>
            <div className="about-list">
              <h4>Achievements</h4>
              {achievements.map((item) => (
                <div key={item}>
                  <strong>{item}</strong>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
