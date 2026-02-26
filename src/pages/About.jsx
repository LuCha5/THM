import React from 'react'
import { User, Award, Target, Code, Shield, Mail, Github, Linkedin, ExternalLink } from 'lucide-react'
import './About.css'

function About() {
  const skills = [
    { category: 'Cybersécurité', items: ['Pentest Web', 'Linux Privilege Escalation', 'Network Security', 'OSINT', 'CTF'] },
    { category: 'Développement', items: ['React', 'Node.js', 'Python', 'JavaScript/TypeScript', 'REST APIs'] },
    { category: 'Cloud & DevOps', items: ['Azure', 'Google Cloud', 'Docker', 'CI/CD', 'Terraform'] },
    { category: 'Outils', items: ['Burp Suite', 'Metasploit', 'Nmap', 'Wireshark', 'Git'] }
  ]

  const stats = [
    { label: 'Rooms TryHackMe', value: '150+', icon: <Target /> },
    { label: 'Writeups Publiés', value: '25', icon: <Award /> },
    { label: 'Projets GitHub', value: '12', icon: <Code /> },
    { label: 'Badges Obtenus', value: '28', icon: <Shield /> }
  ]

  return (
    <div className="about">
      <div className="about-hero">
        <div className="about-avatar">
          <User size={80} />
        </div>
        <h1>À propos de moi</h1>
        <p className="about-subtitle">
          Étudiant en cybersécurité passionné | Bachelor en développement web
        </p>
      </div>

      <div className="about-stats">
        {stats.map((stat, index) => (
          <div key={index} className="about-stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <section className="about-section">
        <h2>Mon Parcours</h2>
        <div className="about-content">
          <p>
            Actuellement étudiant en cybersécurité avec un bachelor en développement web, 
            je suis passionné par l'offensive security et les challenges CTF. Mon objectif 
            est de combiner mes compétences en développement avec mon expertise en sécurité 
            pour créer des applications robustes et sécurisées.
          </p>
          <p>
            Je passe une grande partie de mon temps sur TryHackMe où j'ai complété plus de 
            150 rooms, me spécialisant dans le pentest web, l'escalade de privilèges Linux 
            et l'exploitation de vulnérabilités. Je documente mes apprentissages à travers 
            des writeups détaillés pour aider la communauté.
          </p>
        </div>
      </section>

      <section className="about-section">
        <h2>Compétences Techniques</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div key={index} className="skill-group">
              <h3>{skillGroup.category}</h3>
              <ul>
                {skillGroup.items.map((skill, idx) => (
                  <li key={idx}>
                    <span className="skill-bullet">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section contact-section">
        <h2>Contactez-moi</h2>
        <p className="contact-text">
          Intéressé par mon profil ou souhaitez discuter de cybersécurité ? N'hésitez pas à me contacter !
        </p>
        <div className="contact-links">
          <a href="mailto:contact@example.com" className="contact-btn">
            <Mail size={20} />
            Email
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Github size={20} />
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a href="https://tryhackme.com" target="_blank" rel="noopener noreferrer" className="contact-btn">
            <Target size={20} />
            TryHackMe
          </a>
        </div>
      </section>
    </div>
  )
}

export default About
