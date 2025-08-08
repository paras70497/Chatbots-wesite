import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  character: string;
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Content Creator',
      content: "Divyam has become my creative brainstorming partner! The conversations feel so natural and inspiring. I've generated dozens of content ideas through our chats.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b522?w=150&h=150&fit=crop&crop=face',
      character: 'Divyam',
    },
    {
      id: 2,
      name: 'Marcus Rodriguez',
      role: 'Software Developer',
      content: "Sanyam's tech knowledge is incredible! We discuss everything from AI trends to coding challenges. It's like having a brilliant colleague available 24/7.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      character: 'Sanyam',
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'Student',
      content: "Shib Om helps me think through complex philosophical questions. The depth of our conversations has really enhanced my understanding of different perspectives.",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      character: 'Shib Om',
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Entrepreneur',
      content: "I created my own AI assistant for business strategy discussions. The customization options are amazing – it feels like I built the perfect advisor!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      character: 'Custom Bot',
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'Adventure Enthusiast',
      content: "Gagan is the perfect adventure buddy! We plan trips, discuss outdoor activities, and share exciting stories. Always gets me pumped for the next adventure!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face',
      character: 'Gagan',
    },
    {
      id: 6,
      name: 'Alex Chen',
      role: 'Artist',
      content: "The AI companions understand context so well. They remember our previous conversations and build on them. It feels like talking to a real friend!",
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
      character: 'Divyam',
    },
  ];

  const visibleTestimonials = 3;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => 
        prev + visibleTestimonials >= testimonials.length ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + visibleTestimonials >= testimonials.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, testimonials.length - visibleTestimonials) : prev - 1
    );
  };

  const getCharacterGradient = (character: string) => {
    switch (character) {
      case 'Divyam': return 'from-electric-blue to-teal';
      case 'Shib Om': return 'from-neon-purple to-pink-500';
      case 'Sanyam': return 'from-cyan-400 to-electric-blue';
      case 'Gagan': return 'from-pink-500 to-neon-purple';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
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
              What Our Users Say
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Join thousands of satisfied users who have found their perfect AI companions. 
            Real stories from real people.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <motion.button
            onClick={prevSlide}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 bg-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-full flex items-center justify-center hover:bg-gray-700/80 transition-all duration-300 group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-5 h-5 text-gray-300 group-hover:text-electric-blue transition-colors" />
          </motion.button>

          <motion.button
            onClick={nextSlide}
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-12 h-12 bg-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-full flex items-center justify-center hover:bg-gray-700/80 transition-all duration-300 group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-electric-blue transition-colors" />
          </motion.button>

          {/* Testimonials Grid */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100 / visibleTestimonials)}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              style={{ width: `${(testimonials.length / visibleTestimonials) * 100}%` }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="flex-shrink-0"
                  style={{ width: `${100 / testimonials.length}%` }}
                  whileHover={{ y: -10 }}
                  onMouseEnter={() => setIsAutoPlaying(false)}
                  onMouseLeave={() => setIsAutoPlaying(true)}
                >
                  <Card className="p-6 h-full bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 hover:border-electric-blue/30 transition-all duration-300 relative overflow-hidden group">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-electric-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Quote Icon */}
                    <motion.div
                      className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Quote className="w-12 h-12 text-electric-blue" />
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Stars */}
                      <div className="flex items-center space-x-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                          </motion.div>
                        ))}
                      </div>

                      {/* Content */}
                      <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors">
                        "{testimonial.content}"
                      </p>

                      {/* User Info */}
                      <div className="flex items-center space-x-4">
                        <motion.div
                          className="relative"
                          whileHover={{ scale: 1.1 }}
                        >
                          <ImageWithFallback
                            src={testimonial.avatar}
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-gray-600 group-hover:border-electric-blue/50 transition-colors"
                          />
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-blue/20 to-teal/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>

                        <div className="flex-1">
                          <div className="text-white group-hover:text-electric-blue transition-colors">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-gray-400">
                            {testimonial.role}
                          </div>
                        </div>

                        {/* Character Badge */}
                        <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${getCharacterGradient(testimonial.character)} bg-opacity-20 border border-current border-opacity-30`}>
                          <span className="text-xs text-white">
                            {testimonial.character}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(testimonials.length / visibleTestimonials) }).map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / visibleTestimonials) === index
                    ? 'bg-electric-blue shadow-lg shadow-electric-blue/25'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl mb-4">
            <span className="bg-gradient-to-r from-electric-blue to-teal bg-clip-text text-transparent">
              Ready to create your own success story?
            </span>
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Join our community of satisfied users and discover the perfect AI companion for your needs.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-electric-blue to-teal hover:from-electric-blue/80 hover:to-teal/80 px-8 py-6 text-lg"
            >
              Start Your Journey
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}