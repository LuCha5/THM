import React from 'react'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>TryHackMe Portfolio Hub</h3>
          <p>Cybersécurité | Développement Web | DevSecOps</p>
        </div>

        <div className="footer-section">
          <h4>Navigation</h4>
          <a href="/">Accueil</a>
          <a href="/dashboard">Dashboard</a>
          <a href="/writeups">Writeups</a>
          <a href="/blog">Blog</a>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="mailto:contact@example.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} - Fait avec <Heart size={14} className="heart" /> pour la communauté cyber
        </p>
      </div>
    </footer>
  )
}

export default Footer
