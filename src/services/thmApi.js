import axios from 'axios'

const THM_USER_PUBLIC_ID = '6099036'
// Utiliser le proxy Vite pour éviter les problèmes CORS
const THM_API_BASE = '/api/thm'

/**
 * Parse le HTML retourné par l'API badge de TryHackMe
 */
const parseBadgeHTML = (html) => {
  try {
    // Créer un parser DOM temporaire
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    
    // Extraire le username
    const username = doc.querySelector('.user_name')?.textContent?.trim() || 'Lucha'
    
    // Extraire le rank
    const rank = doc.querySelector('.rank-title')?.textContent?.trim() || 'N/A'
    
    // Extraire les détails (trophy, fire, award, door)
    const detailsTexts = Array.from(doc.querySelectorAll('.details-text')).map(el => el.textContent.trim())
    
    const points = parseInt(detailsTexts[0]) || 0  // Trophy = points
    const streakText = detailsTexts[1] || '0'      // Fire = streak
    const streak = parseInt(streakText.match(/\d+/)?.[0]) || 0
    const badges = parseInt(detailsTexts[2]) || 0  // Award = badges
    const rooms = parseInt(detailsTexts[3]) || 0   // Door = rooms
    
    // Extraire l'avatar URL
    const avatarStyle = doc.querySelector('.thm-avatar')?.getAttribute('style') || ''
    const avatarMatch = avatarStyle.match(/url\((.*?)\)/)
    const avatar = avatarMatch ? avatarMatch[1] : ''
    
    return {
      username,
      rank,
      points,
      streak,
      badges,
      roomsCompleted: rooms,
      avatar,
      level: parseInt(rank.match(/0x(\d+)/)?.[1]) || 0
    }
  } catch (error) {
    console.error('Erreur lors du parsing du badge HTML:', error)
    return null
  }
}

/**
 * Récupère le profil public d'un utilisateur TryHackMe
 */
export const getUserProfile = async () => {
  try {
    const response = await axios.get(`${THM_API_BASE}/badges/public-profile`, {
      params: { userPublicId: THM_USER_PUBLIC_ID }
    })
    console.log('Données brutes de l\'API THM:', response.data)
    
    // L'API retourne du HTML, on doit le parser
    const parsedData = parseBadgeHTML(response.data)
    console.log('Données parsées:', parsedData)
    
    return parsedData
  } catch (error) {
    console.error('Erreur lors de la récupération du profil THM:', error)
    // Retourner des données de fallback en cas d'erreur
    return null
  }
}

/**
 * Transforme les données brutes de l'API THM en format utilisable
 */
export const formatTHMData = (rawData) => {
  if (!rawData) return null

  // Les données sont déjà parsées, on les retourne directement
  return {
    username: rawData.username || 'Lucha',
    avatar: rawData.avatar || '',
    rank: rawData.rank || 'N/A',
    points: rawData.points || 0,
    level: rawData.level || 0,
    streak: rawData.streak || 0,
    roomsCompleted: rawData.roomsCompleted || 0,
    badges: rawData.badges || 0,
  }
}

/**
 * Récupère les données formatées de l'utilisateur
 */
export const getTHMStats = async () => {
  const rawData = await getUserProfile()
  return formatTHMData(rawData)
}
