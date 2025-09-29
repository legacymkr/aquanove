'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Waves, Rocket, BookOpen, Star, Droplets } from 'lucide-react'
import { useEffect, useState } from 'react'

// Animated background particles
const BackgroundParticles = () => {
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number, type: 'star' | 'bubble'}>>([])

  useEffect(() => {
    const newParticles = []
    // Stars (space side)
    for (let i = 0; i < 30; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 50, // Left half for space
        y: Math.random() * 100,
        type: 'star' as const
      })
    }
    // Bubbles (ocean side)
    for (let i = 30; i < 60; i++) {
      newParticles.push({
        id: i,
        x: 50 + Math.random() * 50, // Right half for ocean
        y: Math.random() * 100,
        type: 'bubble' as const
      })
    }
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute w-1 h-1 rounded-full ${
            particle.type === 'star' 
              ? 'bg-space-primary animate-twinkle' 
              : 'bg-ocean-primary animate-bubble'
          }`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: particle.type === 'star' ? 4 : 8,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

// Latest articles component
const LatestArticles = ({ category, articles, theme }: {
  category: string
  articles: Array<{id: string, title: string, excerpt: string, date: string}>
  theme: 'space' | 'ocean'
}) => {
  const themeColors = theme === 'space' 
    ? { bg: 'bg-space-card', text: 'text-space-text', accent: 'text-space-primary' }
    : { bg: 'bg-ocean-card', text: 'text-ocean-text', accent: 'text-ocean-primary' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`${themeColors.bg} rounded-2xl p-8 backdrop-blur-sm border border-white/10`}
    >
      <div className="flex items-center gap-3 mb-6">
        {theme === 'space' ? (
          <Rocket className={`${themeColors.accent} w-6 h-6`} />
        ) : (
          <Waves className={`${themeColors.accent} w-6 h-6`} />
        )}
        <h2 className={`text-2xl font-bold ${themeColors.accent}`}>
          Latest {category} Articles
        </h2>
      </div>
      
      <div className="space-y-6">
        {articles.map((article, index) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group cursor-pointer"
          >
            <h3 className={`text-lg font-semibold ${themeColors.text} group-hover:${themeColors.accent} transition-colors mb-2`}>
              {article.title}
            </h3>
            <p className={`${themeColors.text}/80 text-sm line-clamp-2 mb-3`}>
              {article.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <span className={`text-xs ${themeColors.text}/60`}>
                {article.date}
              </span>
              <ArrowRight className={`w-4 h-4 ${themeColors.accent} group-hover:translate-x-1 transition-transform`} />
            </div>
          </motion.article>
        ))}
      </div>
      
      <Link 
        href={`/${theme}/latest-posts`}
        className={`inline-flex items-center gap-2 mt-6 px-6 py-3 ${themeColors.bg} border border-white/20 rounded-lg ${themeColors.accent} hover:bg-white/10 transition-all duration-300 font-medium`}
      >
        View All {category} Articles
        <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  )
}

export default function Homepage() {
  // Mock data - replace with real data from your API
  const spaceArticles = [
    {
      id: '1',
      title: 'The Mysteries of Black Holes',
      excerpt: 'Exploring the enigmatic nature of these cosmic phenomena that bend space and time.',
      date: 'Dec 15, 2024'
    },
    {
      id: '2', 
      title: 'Journey to Mars: Latest Discoveries',
      excerpt: 'Recent findings from Mars rovers reveal new insights about the Red Planet.',
      date: 'Dec 12, 2024'
    },
    {
      id: '3',
      title: 'Stellar Nurseries: Where Stars Are Born',
      excerpt: 'Witnessing the birth of stars in the cosmic clouds of gas and dust.',
      date: 'Dec 10, 2024'
    }
  ]

  const oceanArticles = [
    {
      id: '4',
      title: 'The Abyssal Plain: Earth\'s Final Frontier',
      excerpt: 'Diving into the deepest parts of our oceans where mystery still reigns.',
      date: 'Dec 14, 2024'
    },
    {
      id: '5',
      title: 'Bioluminescent Wonders of the Deep',
      excerpt: 'Discovering creatures that create their own light in the darkness.',
      date: 'Dec 11, 2024'
    },
    {
      id: '6',
      title: 'Hydrothermal Vents: Oases of Life',
      excerpt: 'How life thrives in the most extreme conditions on Earth.',
      date: 'Dec 9, 2024'
    }
  ]

  return (
    <div className="min-h-screen bg-main-gradient overflow-hidden">
      <BackgroundParticles />
      
      {/* Split background effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-space-gradient opacity-50" 
             style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }} />
        <div className="absolute inset-0 bg-ocean-gradient opacity-50" 
             style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }} />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mb-12"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className="text-space-primary animate-glow">Aqua</span>
              <span className="text-ocean-primary animate-glow">Nova</span>
            </h1>
            <p className="text-xl md:text-2xl text-main-text/90 max-w-4xl mx-auto leading-relaxed">
              Journey through the deepest mysteries of <span className="text-space-primary">space</span> and 
              the darkest corners of the <span className="text-ocean-primary">ocean</span>
            </p>
          </motion.div>

          {/* Navigation Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid md:grid-cols-2 gap-8 mb-16"
          >
            {/* Space Portal */}
            <Link href="/space" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative bg-space-card/30 backdrop-blur-sm border border-space-primary/30 rounded-2xl p-8 text-left overflow-hidden transition-all duration-300 group-hover:border-space-primary/60"
              >
                <div className="absolute inset-0 bg-glow-space opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Rocket className="w-8 h-8 text-space-primary" />
                    <h2 className="text-3xl font-bold text-space-primary">Space Exploration</h2>
                  </div>
                  <p className="text-space-text/90 mb-6 text-lg">
                    Venture into the cosmic void where stars are born, black holes reign, 
                    and the universe reveals its deepest secrets.
                  </p>
                  <div className="flex items-center gap-2 text-space-primary font-medium">
                    Explore the Cosmos
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Ocean Portal */}
            <Link href="/ocean" className="group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative bg-ocean-card/30 backdrop-blur-sm border border-ocean-primary/30 rounded-2xl p-8 text-left overflow-hidden transition-all duration-300 group-hover:border-ocean-primary/60"
              >
                <div className="absolute inset-0 bg-glow-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <Waves className="w-8 h-8 text-ocean-primary" />
                    <h2 className="text-3xl font-bold text-ocean-primary">Ocean Depths</h2>
                  </div>
                  <p className="text-ocean-text/90 mb-6 text-lg">
                    Dive into the abyssal depths where bioluminescent creatures glow 
                    and mysteries of the deep await discovery.
                  </p>
                  <div className="flex items-center gap-2 text-ocean-primary font-medium">
                    Dive into the Abyss
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Latest Articles Sections */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-main-text mb-6">
              Latest Discoveries
            </h2>
            <p className="text-xl text-main-text/80 max-w-3xl mx-auto">
              Stay updated with our latest findings from the furthest reaches of space 
              and the deepest trenches of Earth's oceans
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <LatestArticles 
              category="Space" 
              articles={spaceArticles} 
              theme="space" 
            />
            <LatestArticles 
              category="Ocean" 
              articles={oceanArticles} 
              theme="ocean" 
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-20 px-4 bg-black/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <Star className="w-8 h-8 text-space-primary" />
              <BookOpen className="w-8 h-8 text-main-text" />
              <Droplets className="w-8 h-8 text-ocean-primary" />
            </div>
            <h2 className="text-4xl font-bold text-main-text mb-8">About AquaNova</h2>
            <p className="text-xl text-main-text/90 leading-relaxed mb-8">
              AquaNova is your gateway to understanding the two most mysterious realms of our universe: 
              the infinite expanse of space and the profound depths of Earth's oceans. 
              Through cutting-edge research, stunning visuals, and immersive storytelling, 
              we bring you closer to the wonders that exist beyond our everyday world.
            </p>
            <p className="text-lg text-main-text/80 leading-relaxed">
              Join us as we explore black holes and bioluminescence, stellar nurseries and thermal vents, 
              cosmic phenomena and deep-sea mysteries. Every article is a journey into the unknown.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}