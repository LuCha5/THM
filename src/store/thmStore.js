import { create } from 'zustand'
import { getTHMStats } from '../services/thmApi'

const useTHMStore = create((set) => ({
  // État
  userData: null,
  isLoading: false,
  error: null,
  lastUpdate: null,

  // Actions
  fetchUserData: async () => {
    set({ isLoading: true, error: null })
    try {
      const data = await getTHMStats()
      set({ 
        userData: data, 
        isLoading: false,
        lastUpdate: new Date().toISOString()
      })
    } catch (error) {
      set({ 
        error: error.message, 
        isLoading: false 
      })
    }
  },

  // Réinitialiser l'erreur
  clearError: () => set({ error: null })
}))

export default useTHMStore
