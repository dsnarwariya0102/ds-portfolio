import { motion } from 'framer-motion';
import { Star, Download, Sparkles } from 'lucide-react';
import { projects } from '../data';
import './Projects.css';

function ProjectRatings({ ratings }) {
  if (!ratings) return null;

  return (
    <div className="project-ratings">
      {ratings.appStore && (
        <span className="rating-chip">
          <Star size={13} fill="currentColor" />
          App Store {ratings.appStore}★
        </span>
      )}
      {ratings.playStore && (
        <span className="rating-chip">
          <Star size={13} fill="currentColor" />
          Play Store {ratings.playStore}★
        </span>
      )}
      {ratings.users && (
        <span className="rating-chip rating-users">
          <Download size={13} />
          {ratings.users} Users
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-label">Projects</div>
          <h2 className="section-title">Projects that shaped my craft</h2>
          <p className="section-copy">
            Featured production apps with store ratings, plus the features I personally owned —
            payments, cashout flows, and BLE hardware communication.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className={`card project-card ${project.featured ? 'project-featured' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.05 }}
            >
              <div className="project-top">
                <div className="project-top-left">
                  <span className="tag">{project.tag}</span>
                  {project.featured && (
                    <span className="featured-badge">
                      <Sparkles size={12} />
                      Featured
                    </span>
                  )}
                </div>
                <span className="project-period">{project.period}</span>
              </div>

              <h3>{project.title}</h3>
              <ProjectRatings ratings={project.ratings} />
              <p>{project.description}</p>

              {project.contribution && (
                <div className="project-contribution">
                  <span className="contribution-label">My contribution</span>
                  <p>{project.contribution}</p>
                </div>
              )}

              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-stack">
                <span className="stack-label">Stack</span>
                <div className="skill-tags">
                  {project.stack.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
