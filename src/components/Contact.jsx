import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { profile } from '../data';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <motion.div
          className="card contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-label">Contact</div>
          <h2 className="section-title">Let&apos;s build something extraordinary</h2>
          <p className="section-copy">
            Open to senior React Native roles, product teams shipping mobile at scale, and select
            freelance collaborations. The inbox is always open.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <Mail size={16} />
              {profile.email}
            </a>
            <button type="button" className="btn btn-ghost" onClick={copyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="btn btn-ghost">
              <Phone size={16} />
              {profile.phone}
            </a>
            <a href={profile.resumeUrl} className="btn btn-ghost" download>
              Download Resume
            </a>
          </div>
        </motion.div>

        <footer className="site-footer">
          <p>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}. All rights reserved.
          </p>
          <a href="#top">Back to top</a>
          <p>Designed & built with React + Motion</p>
        </footer>
      </div>
    </section>
  );
}
