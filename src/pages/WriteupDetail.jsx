import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Shield, ExternalLink } from 'lucide-react'
import './WriteupDetail.css'

function WriteupDetail() {
  const { slug } = useParams()

  const writeupData = {
    vulnversity: {
      title: 'Vulnversity',
      difficulty: 'Easy',
      category: 'Web',
      date: '2024-02-20',
      readTime: '8 min',
      thmLink: 'https://tryhackme.com/room/vulnversity',
      tags: ['web', 'upload', 'privesc', 'systemctl']
    }
  }

  const writeup = writeupData[slug]

  if (!writeup) {
    return (
      <div className="writeup-not-found">
        <h2>Writeup non trouvé</h2>
        <Link to="/writeups" className="back-link">
          <ArrowLeft size={20} />
          Retour aux writeups
        </Link>
      </div>
    )
  }

  const difficultyColors = {
    'Easy': '#00ff7f',
    'Medium': '#ffa500',
    'Hard': '#ff3e3e'
  }

  return (
    <div className="writeup-detail">
      <Link to="/writeups" className="back-link">
        <ArrowLeft size={20} />
        Retour aux writeups
      </Link>

      <header className="writeup-detail-header">
        <h1>{writeup.title}</h1>
        
        <div className="writeup-detail-meta">
          <span
            className="difficulty-badge"
            style={{ background: difficultyColors[writeup.difficulty] }}
          >
            {writeup.difficulty}
          </span>
          <span className="meta-item">
            <Shield size={18} />
            {writeup.category}
          </span>
          <span className="meta-item">
            <Calendar size={18} />
            {writeup.date}
          </span>
          <span className="meta-item">
            <Clock size={18} />
            {writeup.readTime}
          </span>
          <a
            href={writeup.thmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="thm-link"
          >
            <ExternalLink size={18} />
            Room TryHackMe
          </a>
        </div>

        <div className="writeup-tags">
          {writeup.tags.map((tag, index) => (
            <span key={index} className="tag">#{tag}</span>
          ))}
        </div>
      </header>

      <article className="writeup-content">
        <h2>Reconnaissance</h2>
        <p>Commençons par un scan nmap complet pour identifier les services exposés :</p>
        <pre><code>nmap -sC -sV -oN nmap.txt 10.10.x.x</code></pre>
        
        <h2>Énumération Web</h2>
        <p>Le serveur web sur le port 3333 révèle une application de partage de fichiers. Utilisons gobuster pour découvrir les répertoires cachés.</p>
        
        <h2>Exploitation</h2>
        <p>L'application filtre les extensions de fichiers. Testons différentes extensions pour contourner ce filtre.</p>
        
        <div className="note-box">
          <strong>Note:</strong> Le contenu complet du writeup sera ajouté prochainement.
        </div>
      </article>
    </div>
  )
}

export default WriteupDetail
