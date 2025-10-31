"use client"

import { useEffect, useState, useRef } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/use-auth'

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

export function ProtectedRoute({ 
  children, 
  requireAuth = true, 
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isRedirecting, setIsRedirecting] = useState(false)
  const hasRedirected = useRef(false)

  useEffect(() => {
    // Reset redirect flag when pathname changes
    hasRedirected.current = false
    setIsRedirecting(false)
  }, [pathname])

  useEffect(() => {
    if (loading || hasRedirected.current) return

    const shouldRedirect = (requireAuth && !user) || (!requireAuth && user)
    
    if (shouldRedirect) {
      hasRedirected.current = true
      setIsRedirecting(true)
      
      const targetPath = requireAuth ? redirectTo : '/dashboard'
      
      // Use setTimeout to prevent multiple redirects
      const timeoutId = setTimeout(() => {
        router.replace(targetPath)
      }, 100)
      
      return () => clearTimeout(timeoutId)
    }
  }, [user, loading, requireAuth, redirectTo, router])

  // Show loading only during initial auth check
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-eastern-blue-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eastern-blue-600"></div>
      </div>
    )
  }

  // Don't render anything during redirect
  if (isRedirecting || (requireAuth && !user) || (!requireAuth && user)) {
    return null
  }

  return <>{children}</>
}