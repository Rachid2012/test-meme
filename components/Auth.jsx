'use client'

import { useEffect, useRef, useState } from 'react'
import { db } from '@/lib/db'

export default function Auth() {
  const { user, isLoading, error } = db.useAuth()
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [sentEmail, setSentEmail] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  useEffect(() => {
    if (user) {
      setIsOpen(false)
      setSentEmail('')
      setEmail('')
      setCode('')
    }
  }, [user])

  const toggleOpen = () => {
    setIsOpen((previous) => {
      const next = !previous
      if (!next) {
        setSentEmail('')
        setCode('')
      }
      return next
    })
  }

  const handleSendCode = async (e) => {
    e.preventDefault()
    setIsSending(true)
    try {
      await db.auth.sendMagicCode({ email })
      setSentEmail(email)
      alert('✅ Magic code sent! Check your email.')
    } catch (error) {
      console.error('Send code error:', error)
      alert('❌ Error sending code: ' + error.message)
    } finally {
      setIsSending(false)
    }
  }

  const handleVerifyCode = async (e) => {
    e.preventDefault()
    try {
      await db.auth.signInWithMagicCode({ email: sentEmail, code })
      setIsOpen(false)
      setSentEmail('')
      setEmail('')
      setCode('')
    } catch (error) {
      console.error('Verify code error:', error)
      alert('❌ Error verifying code: ' + error.message)
    }
  }

  const handleSignOut = async () => {
    try {
      await db.auth.signOut()
      setIsOpen(false)
      setSentEmail('')
      setEmail('')
      setCode('')
    } catch (error) {
      console.error('Sign out error:', error)
      alert('❌ Error signing out: ' + error.message)
    }
  }

  const handleBack = () => {
    setSentEmail('')
    setCode('')
  }

  if (isLoading) {
    return (
      <div ref={containerRef} className="relative">
        <div className="inline-flex items-center gap-2 px-3 py-2 glass-effect rounded-full border border-primary-500/20">
          <div className="w-3.5 h-3.5 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin"></div>
          <span className="text-xs font-medium text-gray-400">Loading...</span>
        </div>
      </div>
    )
  }

  if (user) {
    const displayName = user.email || user.id

    return (
      <div ref={containerRef} className="relative">
        <button
          type="button"
          onClick={toggleOpen}
          className="group inline-flex items-center gap-3 rounded-full px-3.5 py-2 glass-effect border border-white/10 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-orange-500 text-base font-bold text-white shadow-md shadow-primary-500/30">
            {displayName?.charAt(0)?.toUpperCase() ?? 'U'}
          </span>
          <span className="flex flex-col text-left leading-none">
            <span className="text-[11px] uppercase tracking-wide text-gray-400">Signed in</span>
            <span className="max-w-[140px] truncate">{displayName}</span>
          </span>
          <span className={`text-lg text-gray-400 transition-transform duration-300 group-hover:text-white ${isOpen ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </button>

        {isOpen && (
          <div className="absolute right-0 mt-3 w-56 glass-effect rounded-2xl border border-primary-500/30 p-4 shadow-xl shadow-primary-500/20 animate-slide-up">
            <button 
              onClick={handleSignOut}
              className="w-full px-4 py-2 bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white border border-red-500/40 hover:border-red-400 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              🚪 Sign Out
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={toggleOpen}
        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary-500 via-orange-500 to-red-400 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-primary-500/30 focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950"
      >
        <span className="absolute inset-0 opacity-0 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100">
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400/40 via-orange-400/40 to-red-400/40 blur-lg"></span>
        </span>
        <span className="relative flex items-center gap-2">
          <span className="text-lg">🔐</span>
          <span>Sign In</span>
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 max-w-xs glass-effect rounded-2xl border border-primary-500/30 p-5 shadow-xl shadow-primary-500/20 animate-slide-up">
          {error && (
            <div className="mb-3 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
              {error.message || 'An unexpected error occurred.'}
            </div>
          )}

          {!sentEmail ? (
            <form onSubmit={handleSendCode} className="space-y-4">
              <div>
                <h3 className="text-lg font-bold bg-gradient-to-r from-primary-400 to-orange-400 bg-clip-text text-transparent">
                  🔐 Sign In
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Enter your email to receive a magic code
                </p>
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                disabled={isSending}
                className="w-full rounded-xl border-2 border-primary-500/30 bg-black/50 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors duration-300 focus:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={isSending}
                className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-orange-500 px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:from-primary-600 hover:to-orange-600 hover:shadow-lg hover:shadow-primary-500/40 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {isSending ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </span>
                ) : (
                  '✨ Send Magic Code'
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div>
                <h3 className="text-lg font-bold bg-gradient-to-r from-primary-400 to-orange-400 bg-clip-text text-transparent">
                  📧 Enter Code
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  We sent a 6-digit code to <span className="font-semibold text-primary-400">{sentEmail}</span>
                </p>
              </div>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                required
                maxLength={6}
                autoFocus
                className="w-full rounded-xl border-2 border-primary-500/30 bg-black/50 px-4 py-3 text-center text-xl font-mono tracking-[0.5em] text-white outline-none transition-colors duration-300 focus:border-primary-500"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-primary-500 to-orange-500 px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:from-primary-600 hover:to-orange-600"
                >
                  ✓ Verify
                </button>
                <button
                  type="button"
                  onClick={handleBack}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 glass-effect hover:bg-white/10"
                >
                  ← Back
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

