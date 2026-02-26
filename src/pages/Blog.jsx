import React from 'react'
import { BookOpen, Calendar, Clock, ArrowRight } from 'lucide-react'
import './Blog.css'

function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'SQL Injection Avancée : Beyond the Basics',
      excerpt: 'Découvrez les techniques modernes d\'injection SQL incluant les blind SQL injection, time-based attacks et les bypasses de WAF.',
      date: '2024-02-15',
      readTime: '12 min',
      category: 'Web Security',
      image: '🛡️'
    },
    {
      id: 2,
      title: 'Privilege Escalation sous Linux : Le Guide Complet',
      excerpt: 'Tour d\'horizon des techniques d\'escalade de privilèges : SUID, capabilities, cron jobs, et bien plus encore.',
      date: '2024-02-08',
      readTime: '15 min',
      category: 'Linux',
      image: '🐧'
    },
    {
      id: 3,
      title: 'Active Directory : Attaques et Défenses',
      excerpt: 'Comprendre et exploiter les vulnérabilités d\'Active Directory, du Kerberoasting au Pass-the-Hash.',
      date: '2024-01-28',
      readTime: '18 min',
      category: 'Windows',
      image: '🏢'
    }
  ]

  return (
    <div className="blog">
      <div className="blog-header">
        <h1>Blog Technique</h1>
        <p>Articles, tutoriels et réflexions sur la cybersécurité</p>
      </div>

      <div className="blog-grid">
        {blogPosts.map((post) => (
          <article key={post.id} className="blog-card">
            <div className="blog-card-emoji">{post.image}</div>
            <div className="blog-card-content">
              <span className="blog-category">{post.category}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <div className="blog-card-footer">
                <div className="blog-meta">
                  <span className="meta-item">
                    <Calendar size={16} />
                    {post.date}
                  </span>
                  <span className="meta-item">
                    <Clock size={16} />
                    {post.readTime}
                  </span>
                </div>
                <button className="read-more">
                  Lire l'article
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="coming-soon">
        <BookOpen size={48} />
        <h3>Plus d'articles à venir...</h3>
        <p>Je publie régulièrement de nouveaux contenus sur mes découvertes et apprentissages</p>
      </div>
    </div>
  )
}

export default Blog
