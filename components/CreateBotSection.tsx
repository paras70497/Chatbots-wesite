import React from 'react';
import { motion } from 'motion/react';
import { Bot, Brush, Zap, Settings, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function CreateBotSection() {
  const steps = [
    {
      icon: Brush,
      title: 'Design Personality',
      description: 'Give your bot a unique personality, interests, and conversation style.',
      color: 'from-electric-blue to-teal',
      delay: 0,
    },
    {
      icon: Settings,
      title: 'Customize Behavior',
      description: 'Set conversation patterns, response styles, and interaction preferences.',
      color: 'from-neon-purple to-pink-500',
      delay: 0.2,
    },
    {
      icon: Zap,
      title: 'Launch & Chat',
      description: 'Deploy your bot instantly and start having amazing conversations.',
      color: 'from-cyan-400 to-electric-blue',
      delay: 0.4,
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-neon-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-electric-blue/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm border border-neon-purple/20 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-neon-purple" />
              <span className="text-sm text-gray-300">Unleash Your Creativity</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className="bg-gradient-to-r from-neon-purple via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                Create Your Own
              </span>
              <br />
              <span className="bg-gradient-to-r from-white to-electric-blue bg-clip-text text-transparent">
                AI Companion
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-xl text-gray-300 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Build a unique AI personality that reflects your vision. No coding required – just your imagination and our powerful bot creation tools.
            </motion.p>

            {/* Features List */}
            <motion.div
              className="space-y-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              {[
                'Drag & drop personality builder',
                'Advanced conversation templates',
                'Custom knowledge bases',
                'Real-time testing & refinement'
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-neon-purple to-pink-500 flex items-center justify-center">
                    <motion.div
                      className="w-2 h-2 bg-white rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-purple to-pink-500 hover:from-neon-purple/80 hover:to-pink-500/80 text-white border-0 shadow-xl shadow-neon-purple/25 px-8 py-6 text-lg group"
              >
                <Bot className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Start Creating
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Animated Steps */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step.delay }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="group"
              >
                <Card className="p-6 bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 hover:border-neon-purple/30 transition-all duration-300 relative overflow-hidden">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Content */}
                  <div className="relative z-10 flex items-start space-x-4">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${step.color} flex items-center justify-center shadow-lg`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      <h3 className="text-xl mb-2 group-hover:text-neon-purple transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                        {step.description}
                      </p>
                    </div>

                    {/* Step Number Badge */}
                    <div className="flex-shrink-0">
                      <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-sm shadow-lg`}>
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Animated Connection Line */}
                  {index < steps.length - 1 && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-px h-8 bg-gradient-to-b from-gray-600 to-transparent"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: step.delay + 0.5, duration: 0.5 }}
                    />
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl mb-4">
              <span className="bg-gradient-to-r from-neon-purple to-pink-500 bg-clip-text text-transparent">
                Ready to bring your AI to life?
              </span>
            </h3>
            <p className="text-gray-300 mb-6">
              Join thousands of creators who have built amazing AI companions. Start with our free plan and upgrade as you grow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-neon-purple to-pink-500 hover:from-neon-purple/80 hover:to-pink-500/80"
              >
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-600 text-gray-300 hover:bg-gray-700/50"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}