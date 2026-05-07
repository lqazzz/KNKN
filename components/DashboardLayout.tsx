'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

interface DashboardLayoutProps {
  children: React.ReactNode
  activeTab: 'overview' | 'candidates' | 'interviews' | 'settings'
}

export function DashboardLayout({ children, activeTab }: DashboardLayoutProps) {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/dashboard" className="text-2xl font-bold text-primary">
              RecruiterAI
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/dashboard"
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'overview'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Overview
              </Link>
              <Link
                href="/dashboard/candidates"
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'candidates'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Candidates
              </Link>
              <Link
                href="/dashboard/interviews"
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'interviews'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Interviews
              </Link>
              <Link
                href="/dashboard/settings"
                className={`px-4 py-2 rounded transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Settings
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.company}</p>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm">
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
    </div>
  )
}
