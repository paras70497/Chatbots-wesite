import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap, Crown, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Switch } from './ui/switch';

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Free',
      description: 'Perfect for trying out AI conversations',
      price: { monthly: 0, annual: 0 },
      features: [
        '3 AI characters available',
        '50 messages per day',
        'Basic conversation features',
        'Community support',
        'Mobile & web access',
      ],
      limitations: [
        'Limited character selection',
        'Daily message limits',
        'Basic features only',
      ],
      buttonText: 'Get Started Free',
      gradient: 'from-gray-600 to-gray-700',
      borderColor: 'border-gray-600/30',
      popular: false,
      icon: Sparkles,
    },
    {
      name: 'Pro',
      description: 'For active users who want more conversations',
      price: { monthly: 12, annual: 120 },
      features: [
        'All 50+ AI characters',
        'Unlimited messages',
        'Advanced conversation features',
        'Priority support',
        'Custom conversation themes',
        'Character personality insights',
        'Export chat history',
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      gradient: 'from-electric-blue to-teal',
      borderColor: 'border-electric-blue/30',
      popular: true,
      icon: Star,
    },
    {
      name: 'Creator',
      description: 'For creators building custom AI companions',
      price: { monthly: 25, annual: 250 },
      features: [
        'Everything in Pro',
        'Create unlimited custom bots',
        'Advanced bot customization',
        'Bot sharing & monetization',
        'Analytics & insights',
        'API access',
        'White-label options',
        'Dedicated account manager',
      ],
      limitations: [],
      buttonText: 'Become a Creator',
      gradient: 'from-neon-purple to-pink-500',
      borderColor: 'border-neon-purple/30',
      popular: false,
      icon: Crown,
    },
  ];

  const savings = (monthly: number, annual: number) => {
    if (monthly === 0) return 0;
    return Math.round(((monthly * 12 - annual) / (monthly * 12)) * 100);
  };

  return (
    <section id="pricing" className="py-20 relative">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl" />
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
              Simple, Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your AI conversation needs. Start free and upgrade anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-lg ${!isAnnual ? 'text-white' : 'text-gray-400'} transition-colors`}>
              Monthly
            </span>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Switch
                checked={isAnnual}
                onCheckedChange={setIsAnnual}
                className="data-[state=checked]:bg-electric-blue"
              />
            </motion.div>
            <span className={`text-lg ${isAnnual ? 'text-white' : 'text-gray-400'} transition-colors`}>
              Annual
            </span>
            {isAnnual && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-green-400 to-teal text-white px-3 py-1 rounded-full text-sm"
              >
                Save up to 17%
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="bg-gradient-to-r from-electric-blue to-teal text-white px-4 py-2 rounded-full text-sm shadow-lg">
                    <Star className="w-4 h-4 inline mr-1" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <Card className={`relative p-8 h-full bg-gray-800/40 backdrop-blur-xl border-2 ${plan.borderColor} hover:border-opacity-60 transition-all duration-300 overflow-hidden ${plan.popular ? 'border-electric-blue/50 shadow-xl shadow-electric-blue/10' : ''}`}>
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 bg-gradient-to-r ${plan.gradient} rounded-full`}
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
                  {/* Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <plan.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    
                    <h3 className="text-2xl mb-2 group-hover:text-electric-blue transition-colors">
                      {plan.name}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-8">
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl text-white">$</span>
                      <motion.span
                        className="text-5xl text-white"
                        key={isAnnual ? 'annual' : 'monthly'}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {isAnnual ? Math.round(plan.price.annual / 12) : plan.price.monthly}
                      </motion.span>
                      <span className="text-xl text-gray-400 ml-1">/month</span>
                    </div>
                    {isAnnual && plan.price.monthly > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-sm text-green-400 mt-1"
                      >
                        Save {savings(plan.price.monthly, plan.price.annual)}% annually
                      </motion.div>
                    )}
                    {isAnnual && plan.price.monthly > 0 && (
                      <div className="text-xs text-gray-500 mt-1">
                        Billed as ${plan.price.annual}/year
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={feature}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + featureIndex * 0.05 }}
                      >
                        <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-gray-300 group-hover:text-gray-200 transition-colors text-sm">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.div 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }}
                    className="mt-auto"
                  >
                    <Button
                      className={`w-full py-6 text-lg ${
                        plan.popular
                          ? `bg-gradient-to-r ${plan.gradient} hover:opacity-90 text-white border-0 shadow-xl shadow-electric-blue/25`
                          : plan.name === 'Free'
                          ? 'bg-gray-700 hover:bg-gray-600 text-white border-0'
                          : `bg-transparent border-2 ${plan.borderColor} text-white hover:bg-gradient-to-r hover:${plan.gradient} hover:border-transparent`
                      } transition-all duration-300`}
                    >
                      {plan.buttonText}
                    </Button>
                  </motion.div>

                  {/* Free Trial Note */}
                  {plan.name !== 'Free' && (
                    <p className="text-xs text-gray-500 text-center mt-3">
                      14-day free trial • No credit card required
                    </p>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="bg-gray-800/30 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl mb-6">
              <span className="bg-gradient-to-r from-electric-blue to-teal bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                {
                  q: "Can I change plans anytime?",
                  a: "Yes! You can upgrade, downgrade, or cancel your subscription at any time. Changes take effect immediately."
                },
                {
                  q: "Do you offer refunds?",
                  a: "We offer a 30-day money-back guarantee for all paid plans. No questions asked."
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards, PayPal, and offer invoice billing for enterprise customers."
                },
                {
                  q: "Is there a free trial?",
                  a: "Yes! All paid plans come with a 14-day free trial. Plus, our Free plan is available forever."
                }
              ].map((faq, index) => (
                <motion.div
                  key={faq.q}
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  <h4 className="text-white">{faq.q}</h4>
                  <p className="text-gray-400 text-sm">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}