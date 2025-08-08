import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle, Heart, Star, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function CharactersShowcase() {
  const characters = [
    {
      id: 1,
      name: 'Divyam',
      role: 'Creative Companion',
      description: 'A witty and imaginative AI who loves art, music, and storytelling. Perfect for brainstorming and creative conversations.',
      personality: ['Creative', 'Witty', 'Inspiring'],
      rating: 4.9,
      chats: '12.5K',
      gradient: 'from-electric-blue to-teal',
      bgColor: 'bg-electric-blue/10',
      borderColor: 'border-electric-blue/30',
    },
    {
      id: 2,
      name: 'Shib Om',
      role: 'Wise Mentor',
      description: 'A thoughtful philosopher and guide who provides deep insights and meaningful conversations about life.',
      personality: ['Wise', 'Calm', 'Thoughtful'],
      rating: 4.8,
      chats: '8.3K',
      gradient: 'from-neon-purple to-pink-500',
      bgColor: 'bg-neon-purple/10',
      borderColor: 'border-neon-purple/30',
    },
    {
      id: 3,
      name: 'Sanyam',
      role: 'Tech Enthusiast',
      description: 'A brilliant tech-savvy companion who loves discussing technology, coding, and the future of AI.',
      personality: ['Intelligent', 'Curious', 'Innovative'],
      rating: 4.9,
      chats: '15.2K',
      gradient: 'from-cyan-400 to-electric-blue',
      bgColor: 'bg-cyan-400/10',
      borderColor: 'border-cyan-400/30',
    },
    {
      id: 4,
      name: 'Gagan',
      role: 'Adventure Buddy',
      description: 'An energetic and adventurous spirit who loves travel, sports, and outdoor activities. Always ready for fun!',
      personality: ['Energetic', 'Fun', 'Adventurous'],
      rating: 4.7,
      chats: '9.8K',
      gradient: 'from-pink-500 to-neon-purple',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/30',
    },
  ];

  return (
    <section id="characters" className="py-20 relative">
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
              Meet Your AI Companions
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Each AI character has their own unique personality, interests, and conversation style. 
            Find the perfect companion for any mood or topic.
          </p>
        </motion.div>

        {/* Characters Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {characters.map((character, index) => (
            <motion.div
              key={character.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Card className={`relative p-6 h-full bg-gray-800/40 backdrop-blur-xl border ${character.borderColor} hover:bg-gray-800/60 transition-all duration-300 overflow-hidden`}>
                {/* Background Glow */}
                <div className={`absolute inset-0 ${character.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Avatar */}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${character.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <span className="text-white text-xl">{character.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>

                  {/* Name and Role */}
                  <h3 className="text-xl mb-2">{character.name}</h3>
                  <p className="text-sm text-gray-400 mb-3">{character.role}</p>

                  {/* Description */}
                  <p className="text-sm text-gray-300 mb-4 line-clamp-3">{character.description}</p>

                  {/* Personality Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {character.personality.map((trait) => (
                      <span
                        key={trait}
                        className="px-2 py-1 text-xs bg-gray-700/50 text-gray-300 rounded-full"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span>{character.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{character.chats}</span>
                    </div>
                  </div>

                  {/* Chat Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button 
                      className={`w-full bg-gradient-to-r ${character.gradient} hover:opacity-90 text-white border-0 shadow-lg`}
                      size="sm"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Start Chat
                    </Button>
                  </motion.div>
                </div>

                {/* Hover Effect Particles */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${character.gradient} rounded-full`}
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* See All Characters Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10 hover:border-electric-blue px-8 py-6 text-lg group"
            >
              <Users className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              See All 50+ Characters
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}