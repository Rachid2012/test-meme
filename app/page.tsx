'use client'

import { db } from '@/lib/db'
import Link from 'next/link'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import MemeCard from '@/components/MemeCard'

export default function HomePage() {
  const { data, isLoading } = db.useQuery({
    memes: {},
  })
  const { user } = db.useAuth()
  const [email, setEmail] = useState('')
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [sentEmail, setSentEmail] = useState('')
  const [code, setCode] = useState('')
  const [activeTab, setActiveTab] = useState('signin') // signin or signup

  const memes = (data?.memes || []).sort((a, b) => b.createdAt - a.createdAt).slice(0, 6)

  const handleSendCode = async (e) => {
    e.preventDefault()
    try {
      await db.auth.sendMagicCode({ email })
      setSentEmail(email)
    } catch (error) {
      alert('❌ Error: ' + error.message)
    }
  }

  const handleVerifyCode = async (e) => {
    e.preventDefault()
    try {
      await db.auth.signInWithMagicCode({ email: sentEmail, code })
      setShowAuthModal(false)
      setSentEmail('')
      setEmail('')
      setCode('')
    } catch (error) {
      alert('❌ Error: ' + error.message)
    }
  }

  return (
    <>
      <Navbar />
      
      {/* Animated Background Orbs - More Vibrant */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-500/30 via-red-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-primary-500/25 via-orange-600/15 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-tr from-red-500/30 via-orange-500/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-gradient-to-tl from-primary-400/20 to-transparent rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-gradient-to-br from-orange-400/25 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '5s' }}></div>
      </div>

      <div className="relative min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Hero Section with Auth */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24 animate-fade-in">
            {/* Left Side - Hero Content */}
            <div className="space-y-8">
              <div className="inline-block">
                <div className="px-4 py-2 glass-effect rounded-full border border-primary-500/30 mb-6">
                  <span className="text-primary-400 font-bold">✨ 100% Free Forever</span>
                </div>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight">
                <span className="bg-gradient-to-r from-primary-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-gradient">
                  Create Epic
                </span>
                <br />
                <span className="text-white">Memes in</span>
                <br />
                <span className="bg-gradient-to-r from-red-400 via-orange-400 to-primary-400 bg-clip-text text-transparent animate-gradient">
                  Seconds
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
                The most powerful and <span className="text-primary-400 font-bold">free meme generator</span> with advanced tools, 
                instant downloads, and a vibrant community of creators.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/editor"
                  className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 via-orange-500 to-red-500 rounded-full font-bold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>🚀</span> Start Creating Free
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                
                <button 
                  onClick={() => {
                    const features = document.getElementById('features')
                    features?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="px-8 py-4 glass-effect hover:bg-white/10 rounded-full font-bold text-lg text-white transition-all duration-300 hover:scale-105"
                >
                  Learn More
                </button>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div>
                  <div className="text-3xl font-black text-primary-400">{isLoading ? '...' : memes.length}+</div>
                  <div className="text-sm text-gray-400 font-medium">Memes Created</div>
                </div>
                <div className="border-l border-gray-700 pl-6">
                  <div className="text-3xl font-black text-orange-400">∞</div>
                  <div className="text-sm text-gray-400 font-medium">Templates</div>
                </div>
                <div className="border-l border-gray-700 pl-6">
                  <div className="text-3xl font-black text-red-400">100%</div>
                  <div className="text-sm text-gray-400 font-medium">Free</div>
                </div>
              </div>
            </div>

            {/* Right Side - Auth Card */}
            <div className="lg:pl-12">
              <div className="relative rounded-3xl p-8 border-2 border-orange-500/40 shadow-2xl shadow-orange-500/30 overflow-hidden bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 backdrop-blur-xl">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-primary-500/40 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-orange-500/40 to-transparent rounded-full blur-3xl"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-red-500/5"></div>
                
                <div className="relative z-10">
                  {user ? (
                    // Logged in state
                    <div className="text-center space-y-6">
                      <div className="text-6xl animate-float">🎉</div>
                      <h3 className="text-3xl font-black text-white">Welcome Back!</h3>
                      <p className="text-gray-400">
                        Signed in as <span className="text-primary-400 font-bold">{user.email}</span>
                      </p>
                      <Link 
                        href="/editor"
                        className="block w-full px-6 py-4 bg-gradient-to-r from-primary-500 to-orange-500 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary-500/50"
                      >
                        🎨 Go to Editor
                      </Link>
                    </div>
                  ) : (
                    // Auth tabs
                    <div className="space-y-6">
                      {/* Tab Headers */}
                      <div className="flex gap-2 p-1 glass-effect rounded-xl">
                        <button
                          onClick={() => setActiveTab('signin')}
                          className={`flex-1 px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                            activeTab === 'signin'
                              ? 'bg-gradient-to-r from-primary-500 to-orange-500 text-white shadow-lg'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          Sign In
                        </button>
                        <button
                          onClick={() => setActiveTab('signup')}
                          className={`flex-1 px-6 py-3 rounded-lg font-bold transition-all duration-300 ${
                            activeTab === 'signup'
                              ? 'bg-gradient-to-r from-primary-500 to-orange-500 text-white shadow-lg'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          Sign Up
                        </button>
                      </div>

                      {/* Tab Content */}
                      {!sentEmail ? (
                        <form onSubmit={handleSendCode} className="space-y-4">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-2">
                              {activeTab === 'signin' ? '🔐 Welcome Back' : '🎨 Create Account'}
                            </h3>
                            <p className="text-gray-400">
                              {activeTab === 'signin' 
                                ? 'Sign in to access your creations' 
                                : 'Join our creative community today'}
                            </p>
                          </div>

                          <div className="space-y-3">
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="your@email.com"
                              required
                              className="w-full px-4 py-4 bg-black/50 border-2 border-primary-500/30 focus:border-primary-500 rounded-xl text-white placeholder-gray-500 outline-none transition-colors duration-300"
                            />
                            
                            <button
                              type="submit"
                              className="w-full px-6 py-4 bg-gradient-to-r from-primary-500 to-orange-500 hover:from-primary-600 hover:to-orange-600 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/50"
                            >
                              {activeTab === 'signin' ? '✨ Send Login Code' : '🚀 Get Started Free'}
                            </button>
                          </div>

                          <div className="pt-4 border-t border-white/10">
                            <p className="text-sm text-gray-400 text-center">
                              We'll send you a magic code via email. No password needed! 🎉
                            </p>
                          </div>
                        </form>
                      ) : (
                        <form onSubmit={handleVerifyCode} className="space-y-4">
                          <div>
                            <h3 className="text-2xl font-bold text-white mb-2">📧 Check Your Email</h3>
                            <p className="text-gray-400">
                              Enter the 6-digit code sent to <span className="text-primary-400 font-semibold">{sentEmail}</span>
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
                            className="w-full px-4 py-5 bg-black/50 border-2 border-primary-500/30 focus:border-primary-500 rounded-xl text-white text-3xl text-center tracking-[0.5em] font-mono outline-none transition-colors duration-300"
                          />

                          <div className="flex gap-2">
                            <button
                              type="submit"
                              className="flex-1 px-6 py-4 bg-gradient-to-r from-primary-500 to-orange-500 text-white font-bold rounded-xl hover:scale-105 transition-transform duration-300"
                            >
                              ✓ Verify
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSentEmail('')
                                setCode('')
                              }}
                              className="px-6 py-4 glass-effect hover:bg-white/10 text-white rounded-xl font-semibold transition-all duration-300"
                            >
                              ← Back
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div id="features" className="mb-24 animate-fade-in relative">
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <div className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 backdrop-blur-sm">
                  <span className="text-orange-400 font-bold text-lg">✨ Features</span>
                </div>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
                Why Choose <span className="bg-gradient-to-r from-primary-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-gradient">Meme Universe</span>?
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Professional-grade tools, completely free forever. No watermarks, no limits.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '🎨', title: 'Advanced Editor', desc: 'Drag, drop, resize text and images with precision', color: 'from-orange-500/10 to-red-500/10' },
                { icon: '⚡', title: 'Lightning Fast', desc: 'Create and download memes in seconds', color: 'from-yellow-500/10 to-orange-500/10' },
                { icon: '💾', title: 'HD Downloads', desc: 'Export in high quality, no watermarks', color: 'from-green-500/10 to-teal-500/10' },
                { icon: '🌟', title: 'Free Forever', desc: 'All features, zero cost, unlimited creations', color: 'from-primary-500/10 to-orange-500/10' },
                { icon: '📱', title: 'Mobile Ready', desc: 'Works perfectly on all devices', color: 'from-cyan-500/10 to-blue-500/10' },
                { icon: '🔒', title: 'Privacy First', desc: 'Your creations, your data, secure', color: 'from-red-500/10 to-pink-500/10' },
                { icon: '🚀', title: 'Share Instantly', desc: 'Post to the community feed instantly', color: 'from-orange-500/10 to-amber-500/10' },
                { icon: '💬', title: 'Active Community', desc: 'Join thousands of meme creators', color: 'from-lime-500/10 to-green-500/10' }
              ].map((feature, i) => (
                <div 
                  key={i}
                  className={`group relative rounded-2xl p-6 border border-white/10 hover:border-orange-500/50 transition-all duration-500 cursor-pointer overflow-hidden bg-gradient-to-br ${feature.color} backdrop-blur-sm hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-red-500/0 group-hover:from-orange-500/10 group-hover:to-red-500/10 transition-all duration-500"></div>
                  <div className="relative z-10">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">{feature.title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Generator Preview Section */}
          <div className="mb-24 animate-fade-in relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-red-500/5 to-orange-500/5 rounded-3xl blur-3xl"></div>
            <div className="relative rounded-3xl p-8 md:p-12 border-2 border-orange-500/30 bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80 backdrop-blur-xl shadow-2xl shadow-orange-500/20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-orange-500/30 to-red-500/30 border border-orange-500/50 backdrop-blur-sm">
                    <span className="text-orange-300 font-bold text-lg">🎯 Quick Start Guide</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                    Create Memes in <span className="bg-gradient-to-r from-primary-400 to-orange-400 bg-clip-text text-transparent">3 Simple Steps</span>
                  </h2>
                  
                  <div className="space-y-5">
                    {[
                      { num: '1', title: 'Upload or Choose Template', desc: 'Start with your image or pick from templates', gradient: 'from-orange-500 to-red-500' },
                      { num: '2', title: 'Add Your Text & Style', desc: 'Customize fonts, colors, and positions', gradient: 'from-red-500 to-orange-600' },
                      { num: '3', title: 'Download & Share', desc: 'Export in HD and share with the world', gradient: 'from-orange-600 to-amber-500' }
                    ].map((step, i) => (
                      <div key={i} className="flex gap-4 items-start group">
                        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center font-black text-2xl flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          {step.num}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors duration-300">{step.title}</h4>
                          <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link 
                    href="/editor"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 via-orange-500 to-red-500 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70"
                  >
                    🎨 Try It Now - It's Free!
                  </Link>
                </div>

                <div className="relative">
                  <div className="relative rounded-2xl p-8 border-2 border-orange-500/30 bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-transparent"></div>
                    <div className="relative aspect-square bg-gradient-to-br from-orange-500/30 via-red-500/20 to-amber-500/30 rounded-xl flex items-center justify-center text-8xl animate-float shadow-inner">
                      <div className="relative">
                        🎭
                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl"></div>
                      </div>
                    </div>
                    <div className="mt-6 text-center relative z-10">
                      <p className="text-gray-300 font-bold text-lg">Your meme will look amazing!</p>
                      <p className="text-sm text-orange-400 mt-2">✨ Professional Quality Output</p>
                    </div>
                  </div>
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-500/40 to-red-500/40 rounded-full blur-3xl animate-pulse"></div>
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-primary-500/40 to-orange-500/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Memes Showcase */}
          {memes.length > 0 && (
            <div className="mb-24 animate-fade-in">
              <div className="text-center mb-12">
                <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Trending</span> Creations
                </h2>
                <p className="text-xl text-gray-400">Check out what our community is creating</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {memes.map((meme, index) => (
                  <div 
                    key={meme.id}
                    className="animate-slide-up hover-lift"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <MemeCard meme={meme} />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Link 
                  href="/feed"
                  className="inline-flex items-center gap-2 px-8 py-4 glass-effect hover:bg-white/10 rounded-full font-bold text-lg text-white transition-all duration-300 hover:scale-105"
                >
                  View All Memes →
                </Link>
              </div>
            </div>
          )}

          {/* Final CTA */}
          <div className="relative text-center rounded-3xl p-16 border-2 border-orange-500/40 animate-fade-in overflow-hidden bg-gradient-to-br from-gray-900/90 via-gray-800/80 to-gray-900/90 backdrop-blur-xl shadow-2xl shadow-orange-500/30">
            {/* Animated background effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-transparent"></div>
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-primary-500/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-tl from-orange-500/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            
            <div className="relative z-10">
              <div className="text-7xl mb-6 animate-float inline-block">🚀</div>
              <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                Ready to Create <span className="bg-gradient-to-r from-primary-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-gradient">Viral Memes</span>?
              </h2>
              <p className="text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Join thousands of creators making the internet funnier, one meme at a time.
              </p>
              <div className="flex flex-wrap gap-4 justify-center items-center mb-8">
                <Link 
                  href="/editor"
                  className="inline-flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-primary-500 via-orange-500 to-red-500 rounded-full font-bold text-2xl text-white hover:scale-105 transition-all duration-300 shadow-2xl shadow-orange-500/60 hover:shadow-orange-500/80"
                >
                  <span>✨</span> Start Creating Now
                </Link>
              </div>
              
              {/* Trust badges */}
              <div className="flex flex-wrap justify-center gap-8 mt-12 pt-8 border-t border-white/10">
                <div className="text-center">
                  <div className="text-3xl mb-2">💯</div>
                  <div className="text-sm text-gray-400 font-medium">100% Free</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="text-sm text-gray-400 font-medium">Instant Download</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🚫</div>
                  <div className="text-sm text-gray-400 font-medium">No Watermarks</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-2">🔓</div>
                  <div className="text-sm text-gray-400 font-medium">No Sign Up Required</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

