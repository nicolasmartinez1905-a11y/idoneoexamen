'use client'

import { useEffect, useState } from 'react'
import { useAuth } from './useAuth'

interface UserProfile {
  id: string
  email: string
  nombre: string
  apellido: string
  ciudad: string | null
  plan: string
  xp_total: number
  racha_actual: number
  racha_record: number
  aciertos_totales: number
  simulacros_completados: number
}

export function useUser() {
  const { user, isLoading: authLoading } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProfile() {
      if (!user) {
        setProfile(null)
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch('/api/user/profile')
        if (!response.ok) {
          throw new Error('Error al obtener perfil')
        }
        const data = await response.json()
        setProfile(data.profile)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al obtener perfil')
        setProfile(null)
      } finally {
        setIsLoading(false)
      }
    }

    if (!authLoading) {
      fetchProfile()
    }
  }, [user, authLoading])

  return {
    user: profile,
    isLoading: authLoading || isLoading,
    error,
  }
}
