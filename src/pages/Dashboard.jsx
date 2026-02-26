import React, { useEffect } from 'react'
import { Trophy, Target, Award, Zap, Calendar, TrendingUp, Loader } from 'lucide-react'
import useTHMStore from '../store/thmStore'
import thmData from '../data/thmData.json'
import './Dashboard.css'

function Dashboard() {
  const { userData, isLoading, error, fetchUserData } = useTHMStore()

  useEffect(() => {
    fetchUserData()
  }, [fetchUserData])

  // Stats en temps réel de l'API
  const userStats = userData || {
    username: "Lucha",
    rank: "Chargement...",
    points: 0,
    roomsCompleted: 0,
    badges: 0,
    streak: 0,
    level: 0
  }

  // Données détaillées du fichier JSON local (à mettre à jour manuellement)
  const progressData = thmData.monthlyProgress
  const categoryData = thmData.categoryProgress
  const recentRooms = thmData.recentRooms

  const difficultyColors = {
    'Easy': '#00ff7f',
    'Medium': '#ffa500',
    'Hard': '#ff3e3e',
    'Insane': '#ff1493'
  }

  // Affichage pendant le chargement
  if (isLoading) {
    return (
      <div className="dashboard">
        <div className="loading-container">
          <Loader size={48} className="spinner" />
          <p>Chargement des données TryHackMe...</p>
        </div>
      </div>
    )
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="dashboard">
        <div className="error-container">
          <p className="error-message">⚠️ Erreur: {error}</p>
          <p>Affichage des données en mode hors ligne</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard TryHackMe</h1>
        <p>Visualisation de ma progression et mes accomplissements</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 217, 255, 0.1)' }}>
            <Trophy size={28} color="#00d9ff" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Classement</p>
            <p className="stat-value">{userStats.rank}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 62, 62, 0.1)' }}>
            <Target size={28} color="#ff3e3e" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Points Total</p>
            <p className="stat-value">{userStats.points.toLocaleString()}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(0, 255, 127, 0.1)' }}>
            <Award size={28} color="#00ff7f" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Rooms Complétées</p>
            <p className="stat-value">{userStats.roomsCompleted}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 165, 0, 0.1)' }}>
            <Zap size={28} color="#ffa500" />
          </div>
          <div className="stat-content">
            <p className="stat-label">Streak</p>
            <p className="stat-value">{userStats.streak} jours</p>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card large">
          <h3><TrendingUp size={20} /> Progression Mensuelle</h3>
          <div className="simple-chart">
            {progressData.map((data, index) => (
              <div key={index} className="chart-bar">
                <div className="bar-container">
                  <div 
                    className="bar" 
                    style={{ height: `${(data.rooms / 30) * 100}%` }}
                  ></div>
                </div>
                <span className="bar-label">{data.month}</span>
                <span className="bar-value">{data.rooms}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3><Target size={20} /> Catégories</h3>
          <div className="category-list">
            {categoryData.map((cat, index) => (
              <div key={index} className="category-item">
                <div className="category-header">
                  <span className="category-name">{cat.name}</span>
                  <span className="category-count">{cat.rooms} rooms</span>
                </div>
                <div className="category-bar-bg">
                  <div 
                    className="category-bar" 
                    style={{ width: `${cat.value}%` }}
                  ></div>
                </div>
                <span className="category-value">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="recent-rooms">
        <h3><Calendar size={20} /> Rooms Récemment Complétées</h3>
        <div className="rooms-list">
          {recentRooms.map((room, index) => (
            <div key={index} className="room-item">
              <div className="room-info">
                <h4>{room.name}</h4>
                <div className="room-badges">
                  <span
                    className="difficulty-badge"
                    style={{ background: difficultyColors[room.difficulty] }}
                  >
                    {room.difficulty}
                  </span>
                  <span className="category-badge">{room.category}</span>
                </div>
              </div>
              <div className="room-meta">
                <span className="room-date">{room.date}</span>
                <span className="room-points">+{room.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
