import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  Video, 
  MessageSquare, 
  Github, 
  FileText,
  Lightbulb,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function CommunitySection() {
  const resources = [
    {
      icon: MessageSquare,
      title: 'Community Forum',
      description: 'Connect with other users, share tips, and get help from the community.',
      link: '#',
      gradient: 'from-electric-blue to-teal',
      stats: '15K+ Members',
    },
    {
      icon: BookOpen,
      title: 'Documentation',
      description: 'Comprehensive guides, API docs, and tutorials for all skill levels.',
      link: '#',
      gradient: 'from-neon-purple to-pink-500',
      stats: '100+ Articles',
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Step-by-step video guides to help you master AI bot creation.',
      link: '#',
      gradient: 'from-cyan-400 to-electric-blue',
      stats: '50+ Videos',
    },
    {
      icon: Lightbulb,
      title: 'Best Practices',
      description: 'Learn from experts about creating engaging AI personalities.',
      link: '#',
      gradient: 'from-yellow-400 to-orange-500',
      stats: 'Expert Tips',
    },
    {
      icon: Github,
      title: 'Open Source',
      description: 'Explore our open-source tools and contribute to the ecosystem.',
      link: '#',
      gradient: 'from-gray-400 to-gray-600',
      stats: '1K+ Stars',
    },
    {
      icon: FileText,
      title: 'Blog',
      description: 'Latest news, updates, and insights about AI and conversational technology.',
      link: '#',
      gradient: 'from-green-400 to-teal',
      stats: 'Weekly Posts',
    },
  ];

  const communityStats = [
    { number: '25K+', label: 'Active Users', icon: Users },
    { number: '500K+', label: 'Conversations Daily', icon: MessageSquare },
    { number: '1M+', label: 'Custom Bots Created', icon: Lightbulb },
    { number: '99%', label: 'User Satisfaction', icon: ArrowRight },
  ];

  return (
    <section id="community" className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl mb-6">
            <span className="bg-gradient-to-r from-white via-electric-blue to-teal bg-clip-text text-transparent">
              Join Our Community
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Connect with fellow AI enthusiasts, learn from experts, and get the most out of your AI companions.
          </p>
        </motion.div>

        {/* Community Stats */}
        <motion.div
          className="grid md:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {communityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="p-6 bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 hover:border-electric-blue/30 transition-all duration-300 group">
                <motion.div
                  className="w-12 h-12 mx-auto mb-4 bg-gradient-to-r from-electric-blue to-teal rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </motion.div>
                <motion.div
                  className="text-3xl text-electric-blue mb-2"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(59, 130, 246, 0)",
                      "0 0 20px rgba(59, 130, 246, 0.5)",
                      "0 0 0px rgba(59, 130, 246, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {stat.label}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="relative p-6 h-full bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 hover:border-electric-blue/30 transition-all duration-300 overflow-hidden cursor-pointer">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${resource.gradient} rounded-full`}
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon and Stats */}
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-r ${resource.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <resource.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded-full">
                      {resource.stats}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl mb-3 group-hover:text-electric-blue transition-colors duration-300">
                    {resource.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 mb-4 leading-relaxed">
                    {resource.description}
                  </p>

                  {/* Link */}
                  <div className="flex items-center text-electric-blue group-hover:text-teal transition-colors duration-300">
                    <span className="text-sm mr-2">Explore</span>
                    <motion.div
                      className="transform group-hover:translate-x-1 transition-transform duration-300"
                      whileHover={{ scale: 1.2 }}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.div>
                  </div>

                  {/* Hover Effect Line */}
                  <motion.div
                    className={`mt-4 h-1 bg-gradient-to-r ${resource.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 max-w-2xl mx-auto">
            <motion.div
              className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-electric-blue to-teal rounded-2xl flex items-center justify-center"
              animate={{ 
                boxShadow: [
                  "0 0 0px rgba(59, 130, 246, 0)",
                  "0 0 30px rgba(59, 130, 246, 0.3)",
                  "0 0 0px rgba(59, 130, 246, 0)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className="text-2xl mb-4">
              <span className="bg-gradient-to-r from-electric-blue to-teal bg-clip-text text-transparent">
                Stay Updated
              </span>
            </h3>
            <p className="text-gray-300 mb-6">
              Get the latest news, tutorials, and tips delivered to your inbox. Join our newsletter for exclusive content and early access to new features.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-700/50 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:border-electric-blue/50 focus:outline-none transition-colors"
              />
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-electric-blue to-teal hover:from-electric-blue/80 hover:to-teal/80 px-6 py-3">
                  Subscribe
                </Button>
              </motion.div>
            </div>
            
            <p className="text-xs text-gray-500 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}