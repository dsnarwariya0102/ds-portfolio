import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { profile } from '../data';
import './Hero.css';

const floatingTags = ['React Native', 'TypeScript', 'Redux', 'BLE', 'Firebase'];

export default function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="pill">
            <span className="pill-dot" />
            {profile.availability}
          </div>

          <h1 className="hero-title">
            <span>{profile.firstName.toUpperCase()}</span>
            <span className="hero-title-outline">{profile.lastName.toUpperCase()}</span>
          </h1>

          <p className="hero-role">
            Senior <span>{profile.role.replace('Senior ', '')}</span>
            <span className="hero-location">
              <MapPin size={16} />
              India
            </span>
          </p>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
            <a href={profile.resumeUrl} className="btn btn-ghost" download>
              Download Resume
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>{profile.yearsExperience}</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>{profile.appsShipped}</strong>
              <span>Apps Shipped</span>
            </div>
            <div>
              <strong>{profile.companies}</strong>
              <span>Companies</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="phone-shell">
            <div className="phone-notch" />
            <div className="phone-screen">
              <p className="phone-kicker">Portfolio</p>
              <h2>
                Building apps
                <br />
                that ship.
              </h2>
              <div className="phone-metrics">
                <div>
                  <strong>{profile.yearsExperience}</strong>
                  <span>YRS</span>
                </div>
                <div>
                  <strong>{profile.appsShipped}</strong>
                  <span>APPS</span>
                </div>
                <div>
                  <strong>{profile.companies}</strong>
                  <span>TEAMS</span>
                </div>
              </div>
              <div className="phone-card">
                <span>Currently</span>
                <strong>Appinventiv</strong>
                <p>Sr. Software Engineer · React Native</p>
              </div>
            </div>
          </div>

          {floatingTags.map((tag, index) => (
            <motion.span
              key={tag}
              className={`float-tag float-tag-${index + 1}`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.2 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
      </div>
    </section>
  );
}
