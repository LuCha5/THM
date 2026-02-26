import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Calendar, Clock, Shield } from 'lucide-react'
import './Writeups.css'

function Writeups() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const writeups = [
    {
      slug: 'vulnversity',
      title: 'Vulnversity',
      difficulty: 'Easy',
      category: 'Web',
      date: '2024-02-20',
      readTime: '8 min',
      description: 'Exploitation d\'une application web vulnérable avec upload de fichiers et escalade de privilèges.',
      tags: ['web', 'upload', 'privesc', 'systemctl']
    },
    {
      slug: 'blue',
      title: 'Blue',
      difficulty: 'Easy',
      category: 'Windows',
      date: '2024-02-18',
      readTime: '6 min',
      description: 'Exploitation de la vulnérabilité EternalBlue (MS17-010) sur une machine Windows.',
      tags: ['windows', 'eternalblue', 'metasploit', 'smb']
    },
    {
      slug: 'kenobi',
      title: 'Kenobi',
      difficulty: 'Easy',
      category: 'Linux',
      date: '2024-02-15',
      readTime: '10 min',
      description: 'Exploitation SMB et manipulation de NFS pour obtenir un accès root.',
      tags: ['linux', 'smb', 'nfs', 'suid']
    }
  ]

  const difficulties = ['all', 'Easy', 'Medium', 'Hard']
  const categories = ['all', 'Web', 'Linux', 'Windows', 'Network']

  const difficultyColors = {
    'Easy': '#00ff7f',
    'Medium': '#ffa500',
    'Hard': '#ff3e3e'
  }

  const filteredWriteups = writeups.filter(writeup => {
    const matchesSearch = writeup.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         writeup.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDifficulty = selectedDifficulty === 'all' || writeup.difficulty === selectedDifficulty
    const matchesCategory = selectedCategory === 'all' || writeup.category === selectedCategory
    return matchesSearch && matchesDifficulty && matchesCategory
  })

  return (
    <div className="writeups">
      <div className="writeups-header">
        <h1>Writeups TryHackMe</h1>
        <p>Solutions détaillées et méthodologies pour les challenges complétés</p>
      </div>

      <div className="writeups-filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Rechercher un writeup..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <Filter size={18} />
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            {difficulties.map(diff => (
              <option key={diff} value={diff}>
                {diff === 'all' ? 'Toutes difficultés' : diff}
              </option>
            ))}
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'Toutes catégories' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="writeups-count">
        {filteredWriteups.length} writeup{filteredWriteups.length > 1 ? 's' : ''} trouvé{filteredWriteups.length > 1 ? 's' : ''}
      </div>

      <div className="writeups-grid">
        {filteredWriteups.map((writeup) => (
          <Link
            key={writeup.slug}
            to={`/writeups/${writeup.slug}`}
            className="writeup-card"
          >
            <div className="writeup-header">
              <h3>{writeup.title}</h3>
              <span
                className="difficulty-badge"
                style={{ background: difficultyColors[writeup.difficulty] }}
              >
                {writeup.difficulty}
              </span>
            </div>

            <p className="writeup-description">{writeup.description}</p>

            <div className="writeup-tags">
              {writeup.tags.map((tag, index) => (
                <span key={index} className="tag">#{tag}</span>
              ))}
            </div>

            <div className="writeup-meta">
              <span className="meta-item">
                <Shield size={16} />
                {writeup.category}
              </span>
              <span className="meta-item">
                <Calendar size={16} />
                {writeup.date}
              </span>
              <span className="meta-item">
                <Clock size={16} />
                {writeup.readTime}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredWriteups.length === 0 && (
        <div className="no-results">
          <p>Aucun writeup trouvé pour ces critères.</p>
        </div>
      )}
    </div>
  )
}

export default Writeups
