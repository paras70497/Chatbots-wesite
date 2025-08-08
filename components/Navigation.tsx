import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Moon, Sun, MessageCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export function Navigation({ isDarkMode, toggleDarkMode }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Characters', href: '#characters' },
    { name: 'Features', href: '#features' },
    { name: 'Community', href: '#community' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-md bg-gray-900/80 border-b border-gray-800/50'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <MessageCircle className="w-8 h-8 text-electric-blue" />
              <Sparkles className="w-4 h-4 text-neon-purple absolute -top-1 -right-1" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-electric-blue to-teal bg-clip-text text-transparent">
              Paras AI
            </span>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-electric-blue transition-colors duration-200 relative group"
                whileHover={{ scale: 1.05 }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-electric-blue to-teal transition-all duration-200 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <motion.button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-200"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-electric-blue" />
              )}
            </motion.button>

            {/* Login Button */}
            <Button variant="ghost" className="text-gray-300 hover:text-white">
              Login
            </Button>

            {/* Start Chatting Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-gradient-to-r from-electric-blue to-teal hover:from-electric-blue/80 hover:to-teal/80 text-white border-0 shadow-lg shadow-electric-blue/25">
                Start Chatting
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}