import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Terminal, BookOpen, BarChart3, Award, ArrowRight } from 'lucide-react'
import useTHMStore from '../store/thmStore'
import './Home.css'

function Home() {
  const { userData, fetchUserData } = useTHMStore()

  useEffect(() => {
    fetchUserData()
  }, [fetchUserData])

  const features = [
    {
      icon: <BarChart3 size={32} />,
      title: 'Dashboard',
      description: 'Visualisez mes statistiques TryHackMe en temps réel',
      link: '/dashboard'
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Writeups',
      description: 'Solutions détaillées des challenges complétés',
      link: '/writeups'
    },
    {
      icon: <Terminal size={32} />,
      title: 'Blog Technique',
      description: 'Articles sur mes découvertes et apprentissages',
      link: '/blog'
    },
    {
      icon: <Award size={32} />,
      title: 'Certifications',
      description: 'Mon parcours et mes accomplissements',
      link: '/about'
    }
  ]

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Cybersécurité <span className="highlight">&</span> Développement
          </h1>
          <p className="hero-subtitle">
            Étudiant en cybersécurité passionné par les CTF, le pentest et le développement web moderne
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">{userData?.roomsCompleted || '...'}</span>
              <span className="stat-label">Rooms Complétées</span>
            </div>
            <div className="stat">
              <span className="stat-value">{userData?.rank || '...'}</span>
              <span className="stat-label">Classement Global</span>
            </div>
            <div className="stat">
              <span className="stat-value">{userData?.badges || '...'}</span>
              <span className="stat-label">Badges</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary">
              Voir mon Dashboard
              <ArrowRight size={20} />
            </Link>
            <Link to="/writeups" className="btn btn-secondary">
              Explorer les Writeups
            </Link>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="terminal-window">
            <div className="terminal-header">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
            </div>
            <div className="terminal-body">
              <p><span className="prompt">$</span> nmap -sV target.thm</p>
              <p className="output">Starting Nmap scan...</p>
              <p className="output success">PORT 22/tcp OPEN ssh</p>
              <p className="output success">PORT 80/tcp OPEN http</p>
              <p><span className="prompt">$</span> gobuster dir -u http://target.thm</p>
              <p className="output">/admin [301]</p>
              <p className="output">/uploads [200]</p>
              <p><span className="prompt">$</span> <span className="cursor">_</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">Explorez mon portfolio</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link to={feature.link} key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="recent-activity">
        <h2 className="section-title">Activité récente</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-date">Il y a 2 jours</div>
            <div className="activity-content">
              <h4>Room complétée : Vulnversity</h4>
              <p>Writeup ajouté avec exploitation web et privilege escalation</p>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-date">Il y a 5 jours</div>
            <div className="activity-content">
              <h4>Badge obtenu : OSINT Expert</h4>
              <p>Certification des compétences en Open Source Intelligence</p>
            </div>
          </div>
          <div className="activity-item">
            <div className="activity-date">Il y a 1 semaine</div>
            <div className="activity-content">
              <h4>Article publié : SQL Injection Avancée</h4>
              <p>Guide complet sur les techniques d'injection SQL moderne</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
