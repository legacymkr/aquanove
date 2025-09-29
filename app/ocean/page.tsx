'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Waves, Fish, Anchor, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'

// Floating bubbles animation
const FloatingBubbles = () => {
  const [bubbles, setBubbles] = useState<Array<{
    id: number
    x: number
    size: number
    delay: number
    duration: number
  }>>([])

  useEffect(() => {
    const newBubbles = []
    for (let i = 0; i < 50; i++) {
      newBubbles.push({
        id: i,
        x: Math.random() * 100,
        size: Math.random() * (16 - 3) + 3, // 3-16px as requested
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 4, // 8-12 seconds
      })
    }
    setBubbles(newBubbles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full bg-ocean-primary/20 border border-ocean-primary/40"
          style={{
            left: `${bubble.x}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
          }}
          animate={{
            y: ['100vh', '-10vh'],
            x: [0, Math.sin(bubble.id) * 100],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: 'linear',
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
      title: 'The Mariana Trench: Earth\'s Final Frontier',
      excerpt: 'Diving 11,000 meters below sea level to explore the deepest known part of Earth\'s oceans and the alien-like creatures that call it home.',
      author: 'Dr. Marina Torres',
      date: 'December 15, 2024',
      readTime: '8 min read',
      image: '/api/placeholder/400/250'
    },
    {
      id: '2',
      title: 'Bioluminescent Symphony: Nature\'s Light Show',
      excerpt: 'Discover how deep-sea creatures create their own light through biochemical reactions, turning the dark abyss into a magical light display.',
      author: 'Prof. James Deepsea',
      date: 'December 12, 2024',
      readTime: '6 min read',
      image: '/api/placeholder/400/250'
    },
    {
      id: '3',
      title: 'Hydrothermal Vents: Oases of Life in the Deep',
      excerpt: 'Exploring these underwater hot springs where life thrives without sunlight, redefining our understanding of life on Earth.',
      author: 'Dr. Sarah Abyss',
      date: 'December 10, 2024',
      readTime: '10 min read',
      image: '/api/placeholder/400/250'
    },
    {
      id: '4',
      title: 'The Midnight Zone: Where Sunlight Never Reaches',
      excerpt: 'Journey into the bathypelagic zone where pressure crushes and darkness reigns, yet life finds extraordinary ways to survive.',
      author: 'Prof. David Current',
      date: 'December 8, 2024',
      readTime: '7 min read',
      image: '/api/placeholder/400/250'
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
          <div className="bg-ocean-card/30 backdrop-blur-sm border border-ocean-primary/20 rounded-2xl overflow-hidden hover:border-ocean-primary/40 transition-all duration-300">
            <div className="h-48 bg-gradient-to-br from-ocean-primary/20 to-ocean-secondary/20 relative overflow-hidden">
              <div className="absolute inset-0 bg-ocean-gradient opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Waves className="w-16 h-16 text-ocean-primary/60" />
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-2 text-sm text-ocean-text/60 mb-3">
                <span>{article.author}</span>
                <span>•</span>
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
              
              <h3 className="text-xl font-bold text-ocean-text group-hover:text-ocean-primary transition-colors mb-3 line-clamp-2">
                {article.title}
              </h3>
              
              <p className="text-ocean-text/80 text-sm leading-relaxed mb-4 line-clamp-3">
                {article.excerpt}
              </p>
              
              <div className="flex items-center gap-2 text-ocean-primary font-medium">
                <span>Read More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}

export default function OceanHomepage() {
  return (
    <div className="min-h-screen bg-ocean-gradient relative">
      {/* Fixed background with bubbles */}
      <div className="fixed inset-0 bg-ocean-gradient">
        <FloatingBubbles />
        
        {/* Deep ocean texture overlay */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ocean-primary/5 to-ocean-secondary/10" />
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, rgba(0, 188, 212, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 80% 70%, rgba(38, 198, 218, 0.1) 0%, transparent 50%),
                             radial-gradient(circle at 40% 80%, rgba(0, 229, 255, 0.05) 0%, transparent 50%)`
          }} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="py-6 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <Anchor className="w-8 h-8 text-ocean-primary" />
              <span className="text-2xl font-bold text-ocean-text">Abyssal Scribe</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/ocean/latest-posts" className="text-ocean-text/80 hover:text-ocean-primary transition-colors">
                Articles
              </Link>
              <Link href="/ocean/about" className="text-ocean-text/80 hover:text-ocean-primary transition-colors">
                About
              </Link>
              <Link href="/" className="text-ocean-text/80 hover:text-ocean-primary transition-colors">
                Back to AquaNova
              </Link>
            </nav>

            {/* Latest Posts Button - Top Right */}
            <Link href="/ocean/latest-posts">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-ocean-primary/20 backdrop-blur-sm border border-ocean-primary/40 text-ocean-primary px-6 py-3 rounded-lg font-medium hover:bg-ocean-primary/30 transition-all duration-300 flex items-center gap-2"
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
              <h1 className="text-6xl md:text-8xl font-bold mb-6 text-ocean-primary animate-glow">
                Abyssal Scribe
              </h1>
              <p className="text-xl md:text-2xl text-ocean-text/90 max-w-3xl mx-auto leading-relaxed mb-8">
                A cinematic journey into the abyss, where every post is a chapter in an unfolding story
              </p>
              <p className="text-lg text-ocean-text/80 max-w-2xl mx-auto leading-relaxed">
                Dive deep into the mysteries of Earth's oceans, from bioluminescent creatures 
                to hydrothermal vents, from the twilight zone to the hadal depths.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            >
              <Link href="/ocean/latest-posts">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-ocean-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-glow-ocean hover:shadow-glow-ocean/80 transition-all duration-300 flex items-center gap-3"
                >
                  <Fish className="w-5 h-5" />
                  Explore the Depths
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              
              <Link href="/ocean/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-transparent border-2 border-ocean-primary/60 text-ocean-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-ocean-primary/10 transition-all duration-300"
                >
                  About the Journey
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
              <span className="text-ocean-text/60 text-sm">Dive deeper</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChevronDown className="w-6 h-6 text-ocean-primary" />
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
              <h2 className="text-4xl md:text-5xl font-bold text-ocean-text mb-8">
                Into the Blue Void
              </h2>
              <div className="text-lg text-ocean-text/90 leading-relaxed space-y-6">
                <p>
                  The ocean covers more than 70% of our planet's surface, yet we've explored less than 5% of it. 
                  In these vast blue depths lie secrets that could reshape our understanding of life, 
                  climate, and the very nature of existence on Earth.
                </p>
                <p>
                  From the sunlit surface waters to the crushing depths of oceanic trenches, 
                  each zone harbors unique ecosystems and phenomena that seem almost alien. 
                  Bioluminescent jellies dance in the darkness, while giant tube worms thrive 
                  around superheated volcanic vents in complete absence of sunlight.
                </p>
                <p>
                  Join us as we descend into these mysterious realms, uncovering stories of 
                  adaptation, discovery, and the profound beauty that exists in Earth's final frontier.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Latest Articles */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-ocean-text mb-6">
                Recent Expeditions
              </h2>
              <p className="text-xl text-ocean-text/80 max-w-3xl mx-auto">
                Our latest deep-sea discoveries and explorations into the unknown depths
              </p>
            </motion.div>

            <LatestArticles />

            {/* View All Articles Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mt-12"
            >
              <Link href="/ocean/latest-posts">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-ocean-card/30 backdrop-blur-sm border border-ocean-primary/40 text-ocean-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-ocean-primary/10 transition-all duration-300 flex items-center gap-3 mx-auto"
                >
                  View All Articles
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-ocean-primary/20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Anchor className="w-8 h-8 text-ocean-primary" />
              <span className="text-2xl font-bold text-ocean-text">Abyssal Scribe</span>
            </div>
            <p className="text-ocean-text/60">
              Part of the AquaNova network • Exploring the mysteries beneath the waves
            </p>
            <div className="flex justify-center gap-6 mt-6">
              <Link href="/" className="text-ocean-text/60 hover:text-ocean-primary transition-colors">
                AquaNova Home
              </Link>
              <Link href="/space" className="text-ocean-text/60 hover:text-ocean-primary transition-colors">
                Space Section
              </Link>
              <Link href="/ocean/about" className="text-ocean-text/60 hover:text-ocean-primary transition-colors">
                About
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}