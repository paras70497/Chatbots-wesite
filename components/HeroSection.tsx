import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bot, Users, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const floatingAvatars = [
    { name: 'Divyam', color: 'from-electric-blue to-teal', delay: 0 },
    { name: 'Shib Om', color: 'from-neon-purple to-pink-500', delay: 0.2 },
    { name: 'Sanyam', color: 'from-cyan-400 to-electric-blue', delay: 0.4 },
    { name: 'Gagan', color: 'from-pink-500 to-neon-purple', delay: 0.6 },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm border border-electric-blue/20 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Zap className="w-4 h-4 text-electric-blue" />
              <span className="text-sm text-gray-300">Next-Gen AI Companions</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-white via-electric-blue to-teal bg-clip-text text-transparent">
                Your AI Friends,
              </span>
              <br />
              <span className="bg-gradient-to-r from-neon-purple via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                Always Ready to Talk
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-xl text-gray-300 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Chat with AI personalities like Divyam, Shib Om, Sanyam, and Gagan, or create your own custom chatbot companions. Experience conversations that feel real, engaging, and fun.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-electric-blue to-teal hover:from-electric-blue/80 hover:to-teal/80 text-white border-0 shadow-xl shadow-electric-blue/25 px-8 py-6 text-lg group"
                >
                  Start Chatting Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-neon-purple/50 text-neon-purple hover:bg-neon-purple/10 hover:border-neon-purple px-8 py-6 text-lg group"
                >
                  <Bot className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                  Create Your Bot
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex items-center justify-center lg:justify-start space-x-8 mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="text-center">
                <div className="text-2xl text-electric-blue">10K+</div>
                <div className="text-sm text-gray-400">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-neon-purple">50+</div>
                <div className="text-sm text-gray-400">AI Characters</div>
              </div>
              <div className="text-center">
                <div className="text-2xl text-teal">24/7</div>
                <div className="text-sm text-gray-400">Availability</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Mockup and Floating Avatars */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* 3D Chat Interface Mockup */}
            <div className="relative mx-auto max-w-md">
              <motion.div
                className="bg-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-6 shadow-2xl shadow-electric-blue/10"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Chat Header */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-electric-blue to-teal rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white">Divyam</div>
                    <div className="text-xs text-gray-400">Online now</div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="space-y-3">
                  <motion.div
                    className="bg-gray-700/50 rounded-2xl p-3 max-w-[80%]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <p className="text-sm text-gray-200">Hey! I'm Divyam, your AI companion. What would you like to talk about today?</p>
                  </motion.div>
                  
                  <motion.div
                    className="bg-gradient-to-r from-electric-blue to-teal rounded-2xl p-3 max-w-[80%] ml-auto"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                  >
                    <p className="text-sm text-white">Tell me about your day!</p>
                  </motion.div>
                  
                  <motion.div
                    className="bg-gray-700/50 rounded-2xl p-3 max-w-[80%]"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2 }}
                  >
                    <p className="text-sm text-gray-200">I'd love to hear about it! Did anything exciting happen? ✨</p>
                  </motion.div>
                </div>

                {/* Typing Indicator */}
                <motion.div
                  className="flex items-center space-x-2 mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                >
                  <div className="flex space-x-1">
                    <motion.div
                      className="w-2 h-2 bg-electric-blue rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-electric-blue rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div
                      className="w-2 h-2 bg-electric-blue rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">Divyam is typing...</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Floating Character Avatars */}
            {floatingAvatars.map((avatar, index) => (
              <motion.div
                key={avatar.name}
                className={`absolute w-16 h-16 rounded-full bg-gradient-to-r ${avatar.color} flex items-center justify-center shadow-lg shadow-electric-blue/20`}
                style={{
                  top: `${20 + (index * 15)}%`,
                  left: index % 2 === 0 ? '-10%' : '90%',
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -20, 0]
                }}
                transition={{ 
                  opacity: { delay: avatar.delay },
                  scale: { delay: avatar.delay },
                  y: { 
                    duration: 2 + index * 0.5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: avatar.delay
                  }
                }}
              >
                <span className="text-white text-sm">{avatar.name.split(' ').map(n => n[0]).join('')}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}