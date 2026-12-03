import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (city) => {
        const exists = get().favorites.some(
          (item) => item.name.toLowerCase() === city.name.toLowerCase()
        )
        if (!exists) {
          set((state) => ({
            favorites: [...state.favorites, city],
          }))
        }
      },
      removeFavorite: (cityName) => {
        set((state) => ({
          favorites: state.favorites.filter(
            (item) => item.name.toLowerCase() !== cityName.toLowerCase()
          ),
        }))
      },
    }),
    {
      name: 'skycast-favorites',
    }
  )
)