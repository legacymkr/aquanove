'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Rocket, Star, Telescope, ChevronDown, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

// Twinkling stars animation
const TwinklingStars = () => {
  const [stars, setStars] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    opacity: number
    twinkleDelay: number
  }>>([])

  useEffect(() => {
    const newStars = []
    for (let i = 0; i < 200; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1, // 1-4px stars
        opacity: Math.random() * 0.8 + 0.2,
        twinkleDelay: Math.random() * 4,
      })
    }
    setStars(newStars)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-space-primary"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
          animate={{
            opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 4,
            delay: star.twinkleDelay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      
      {/* Larger bright stars */}
      {stars.slice(0, 20).map((star) => (
        <motion.div
          key={`bright-${star.id}`}
          className="absolute"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
        >
          <motion.div
            className="w-1 h-1 bg-space-primary rounded-full"
            animate={{
              boxShadow: [
                '0 0 6px rgba(100, 255, 218, 0.8)',
                '0 0 20px rgba(100, 255, 218, 1), 0 0 30px rgba(100, 255, 218, 0.8)',
                '0 0 6px rgba(100, 255, 218, 0.8)',
              ],
            }}
            transition={{
              duration: 3,
              delay: star.twinkleDelay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      ))}
    </div>
  )
}

// Shooting stars effect
const ShootingStars = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-px h-px bg-space-primary"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
          }}
          animate={{
            x: [0, 300],
            y: [0, 150],
            opacity: [0, 1, 0],
            boxShadow: [
              '0 0 0px rgba(100, 255, 218, 0)',
              '0 0 20px rgba(100, 255, 218, 1), -300px -150px 10px rgba(100, 255, 218, 0.5)',
              '0 0 0px rgba(100, 255, 218, 0)',
            ],
          }}
          transition={{
            duration: 2,
            delay: i * 8 + Math.random() * 5,
            repeat: Infinity,
            repeatDelay: 15,
          }}
        />
      ))}
    </div>
  )
}

// Latest articles component
const LatestArticles = () => {
  const articles = [
    {
      id: '1',
      title: 'The Event Horizon: Where Time Stands Still',
      excerpt: 'Journey to the edge of a black hole where the laws of physics bend and reality becomes stranger than fiction.',
      author: 'Dr. Cosmos Stellar',
      date: 'December 15, 2024',
      readTime: '12 min read',
      category: 'Black Holes'
    },
    {
      id: '2',
      title: 'Exoplanets: Worlds Beyond Our Solar System',
      excerpt: 'Discovering potentially habitable worlds orbiting distant stars and what they might tell us about life in the universe.',
      author: 'Prof. Nova Explorer',
      date: 'December 12, 2024',
      readTime: '9 min read',
      category: 'Exoplanets'
    },
    {
      id: '3',
      title: 'Stellar Nurseries: Birthplace of Stars',
      excerpt: 'Witness the cosmic ballet of gas and dust clouds as they collapse under gravity to birth new stars and solar systems.',
      author: 'Dr. Nebula Voyager',
      date: 'December 10, 2024',
      readTime: '8 min read',
      category: 'Star Formation'
    },
    {
      id: '4',
      title: 'Dark Matter: The Universe\'s Greatest Mystery',
      excerpt: 'Exploring the invisible substance that makes up 85% of all matter in the universe yet remains completely enigmatic.',
      author: 'Prof. Quantum Deep',
      date: 'December 8, 2024',
      readTime: '15 min read',
      category: 'Cosmology'
    }
  ]

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {articles.map((article, index) => (
        <motion.article
          key={article.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="group cursor-pointer"
        >
          <div className="bg-space-card/30 backdrop-blur-sm border border-space-primary/20 rounded-2xl overflow-hidden hover:border-space-primary/40 transition-all duration-300 hover:shadow-glow-space">
            <div className="h-48 bg-gradient-to-br from-space-primary/20 to-space-secondary/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-space-gradient opacity-60" />
              <TwinklingStars />
              <div className="absolute inset-0 flex items-center justify-center">
                <Rocket className="w-16 h-16 text-space-primary/60" />
              </div>
              <div className="absolute top-4 left-4">
                <span className="bg-space-primary/20 text-space-primary px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border border-space-primary/40">
                  {article.category}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-2 text-sm text-space-text/60 mb-3">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
              
              <h3 className="text-xl font-bold text-space-text group-hover:text-space-primary transition-colors mb-3 line-clamp-2">
                {article.title}
              </h3>
              
              <p className="text-space-text/80 text-sm leading-relaxed mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-2 text-space-primary font-medium">
                <span>Launch Into Reading</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export default function SpaceHomepage() {
  return (
    <div className="min-h-screen bg-space-gradient relative">
      {/* Fixed background with stars */}
      <div className="fixed inset-0 bg-space-gradient">
        <TwinklingStars />
        <ShootingStars />
        
        {/* Nebula-like gradient overlays */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(100, 255, 218, 0.15) 0%, transparent 50%),
                             radial-gradient(circle at 80% 30%, rgba(79, 195, 247, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 40% 70%, rgba(0, 230, 118, 0.08) 0%, transparent 50%),
                             radial-gradient(circle at 70% 80%, rgba(100, 255, 218, 0.12) 0%, transparent 50%)`
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <Star className="w-8 h-8 text-space-primary" />
              <span className="text-2xl font-bold text-space-text">Abyssal Echoes</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/space/latest-posts" className="text-space-text/80 hover:text-space-primary transition-colors">
                Articles
              </Link>
              <Link href="/space/about" className="text-space-text/80 hover:text-space-primary transition-colors">
                About
              </Link>
              <Link href="/" className="text-space-text/80 hover:text-space-primary transition-colors">
                Back to AquaNova
              </Link>
            </nav>

            {/* Latest Posts Button - Top Right */}
            <Link href="/space/latest-posts">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-space-primary/20 backdrop-blur-sm border border-space-primary/40 text-space-primary px-6 py-3 rounded-lg font-medium hover:bg-space-primary/30 transition-all duration-300 flex items-center gap-2"
              >
                Latest Posts
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mb-12"
            >
              <h1 className="text-6xl md:text-8xl font-bold mb-6 text-space-primary animate-glow">
                Abyssal Echoes
              </h1>
              <p className="text-xl md:text-2xl text-space-text/90 max-w-3xl mx-auto leading-relaxed mb-8">
                A journey through the deepest mysteries of space and the dark corners of the cosmos
              </p>
              <p className="text-lg text-space-text/80 max-w-2xl mx-auto leading-relaxed">
                From black holes that devour light itself to the birth of stars in distant nebulae, 
                explore the infinite wonders that exist beyond our pale blue dot.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link href="/space/latest-posts">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-space-primary text-space-bg px-8 py-4 rounded-lg font-semibold text-lg shadow-glow-space hover:shadow-glow-space/80 transition-all duration-300 flex items-center gap-3"
                >
                  <Rocket className="w-5 h-5" />
                  Launch Exploration
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              
              <Link href="/space/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-space-primary/60 text-space-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-space-primary/10 transition-all duration-300"
                >
                  About the Mission
                </motion.button>
              </Link>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-space-text/60 text-sm">Explore the cosmos</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChevronDown className="w-6 h-6 text-space-primary" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-space-text mb-8">
                Into the Cosmic Abyss
              </h2>
              <div className="text-lg text-space-text/90 leading-relaxed space-y-6">
                <p>
                  Space is not empty. It's a vast ocean of dark matter, quantum fields, 
                  and energies we're only beginning to understand. In this infinite expanse, 
                  stars are born in stellar nurseries and die in spectacular explosions that 
                  seed the cosmos with the elements of life.
                </p>
                <p>
                  From the event horizons of black holes where time dilates to infinity, 
                  to the edges of the observable universe where light from the cosmic dawn 
                  still travels toward us, every corner of space holds mysteries that challenge 
                  our understanding of reality itself.
                </p>
                <p>
                  Join us as we venture into this cosmic abyss, exploring phenomena that 
                  defy imagination and discoveries that rewrite the laws of physics. 
                  The