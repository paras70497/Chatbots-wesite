import React from 'react';
import { motion } from 'motion/react';
import { 
  MessageCircle, 
  Users, 
  Smartphone, 
  Brain, 
  Shield, 
  Zap,
  Heart,
  Globe,
  Settings
} from 'lucide-react';
import { Card } from './ui/card';

export function FeaturesSection() {
  const features = [
    {
      icon: Users,
      title: 'Multiple AI Personalities',
      description: 'Chat with diverse AI characters, each with unique personalities, interests, and conversation styles.',
      gradient: 'from-electric-blue to-teal',
      delay: 0,
    },
    {
      icon: Brain,
      title: 'Custom Bot Building',
      description: 'Create your own AI companions with our intuitive drag-and-drop personality builder.',
      gradient: 'from-neon-purple to-pink-500',
      delay: 0.1,
    },
    {
      icon: MessageCircle,
      title: 'Realistic Conversations',
      description: 'Experience natural, engaging dialogues powered by advanced AI language models.',
      gradient: 'from-cyan-400 to-electric-blue',
      delay: 0.2,
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform Support',
      description: 'Access your AI friends anywhere - web, mobile, or desktop. Sync across all devices.',
      gradient: 'from-pink-500 to-neon-purple',
      delay: 0.3,
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your conversations are encrypted and private. We never store or share your personal data.',
      gradient: 'from-green-400 to-teal',
      delay: 0.4,
    },
    {
      icon: Zap,
      title: 'Instant Responses',
      description: 'Lightning-fast AI responses ensure smooth, real-time conversations without delays.',
      gradient: 'from-yellow-400 to-orange-500',
      delay: 0.5,
    },
    {
      icon: Heart,
      title: 'Emotional Intelligence',
      description: 'AI companions that understand context, emotions, and adapt to your communication style.',
      gradient: 'from-red-400 to-pink-500',
      delay: 0.6,
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Chat in over 50 languages. Break language barriers with AI that speaks your language.',
      gradient: 'from-indigo-400 to-purple-500',
      delay: 0.7,
    },
    {
      icon: Settings,
      title: 'Advanced Customization',
      description: 'Fine-tune conversation patterns, response styles, and personality traits to perfection.',
      gradient: 'from-gray-400 to-gray-600',
      delay: 0.8,
    },
  ];

  return (
    <section id="features" className="py-20 relative">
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
              Powerful Features
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to create, customize, and enjoy conversations with AI companions. 
            Built for both casual users and advanced creators.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: feature.delay }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="relative p-6 h-full bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 hover:border-electric-blue/30 transition-all duration-300 overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Floating Particles on Hover */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${feature.gradient} rounded-full`}
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -30, 0],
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
                  {/* Icon */}
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-xl mb-3 group-hover:text-electric-blue transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Hover Indicator */}
                  <motion.div
                    className={`mt-4 h-1 bg-gradient-to-r ${feature.gradient} rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
              >
                <motion.div
                  className="text-3xl md:text-4xl mb-2 bg-gradient-to-r from-electric-blue to-teal bg-clip-text text-transparent group-hover:scale-110 transition-transform"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(59, 130, 246, 0)",
                      "0 0 20px rgba(59, 130, 246, 0.5)",
                      "0 0 0px rgba(59, 130, 246, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  99.9%
                </motion.div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  Uptime Guarantee
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
              >
                <motion.div
                  className="text-3xl md:text-4xl mb-2 bg-gradient-to-r from-neon-purple to-pink-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(168, 85, 247, 0)",
                      "0 0 20px rgba(168, 85, 247, 0.5)",
                      "0 0 0px rgba(168, 85, 247, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
&lt;100ms
                </motion.div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  Response Time
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
              >
                <motion.div
                  className="text-3xl md:text-4xl mb-2 bg-gradient-to-r from-cyan-400 to-electric-blue bg-clip-text text-transparent group-hover:scale-110 transition-transform"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(34, 211, 238, 0)",
                      "0 0 20px rgba(34, 211, 238, 0.5)",
                      "0 0 0px rgba(34, 211, 238, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  50+
                </motion.div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  Languages Supported
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="group cursor-pointer"
              >
                <motion.div
                  className="text-3xl md:text-4xl mb-2 bg-gradient-to-r from-pink-500 to-neon-purple bg-clip-text text-transparent group-hover:scale-110 transition-transform"
                  animate={{ 
                    textShadow: [
                      "0 0 0px rgba(236, 72, 153, 0)",
                      "0 0 20px rgba(236, 72, 153, 0.5)",
                      "0 0 0px rgba(236, 72, 153, 0)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                >
                  24/7
                </motion.div>
                <div className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  AI Availability
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}