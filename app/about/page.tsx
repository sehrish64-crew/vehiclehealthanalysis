'use client';

import { motion } from 'framer-motion';
import { Brain, Shield, Target, Users, Globe, Cpu, ChartBar as BarChart3 } from 'lucide-react';

const VALUES = [
  { icon: Brain, title: 'AI-Driven', desc: 'Each result is guided by modern machine learning and intelligent analytics.' },
  { icon: Shield, title: 'Reliable Accuracy', desc: 'Our models are fine-tuned for more than 95% accuracy through ongoing improvement.' },
  { icon: Target, title: 'Actionable Guidance', desc: 'We turn findings into useful recommendations, not just raw measurements.' },
  { icon: Users, title: 'User-Centric', desc: 'Created by vehicle specialists and AI engineers who understand real driving needs.' },
];

const TEAM = [
  { name: 'Dr. Sarah Mitchell', role: 'Chief AI Officer', desc: 'Former Tesla AI researcher with 12+ years in computer vision' },
  { name: 'James Hartley', role: 'Head of Automotive', desc: '20+ years in automotive engineering and vehicle assessment' },
  { name: 'Dr. Wei Zhang', role: 'Lead ML Engineer', desc: 'PhD in deep learning, specialized in image recognition systems' },
  { name: 'Emma Richardson', role: 'Product Director', desc: 'Former product lead at major automotive SaaS platforms' },
];

const METRICS = [
  { value: '50K+', label: 'Health Analyses Completed' },
  { value: '95%', label: 'Detection Accuracy' },
  { value: '2M+', label: 'Images Processed' },
  { value: '4.9/5', label: 'Customer Rating' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-white via-red-50/10 to-white">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 mb-6">
              <Globe className="w-4 h-4 text-red-900" />
              <span className="text-sm text-red-900 font-medium">About Vehicle Health Analysis</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Redefining Vehicle Health with <span className="gradient-text">AI Intelligence</span>
            </h1>
            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Vehicle Health Analysis blends advanced computer vision with automotive know-how to deliver fast, dependable condition insights for every vehicle.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-24">
            {METRICS.map((m, i) => (
              <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                <div className="text-3xl font-bold gradient-text">{m.value}</div>
                <div className="text-sm text-gray-500 mt-1">{m.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our <span className="gradient-text">Values</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {VALUES.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all card-shine">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-red-900" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </motion.div>
            ))}
          </div>

        
        </div>
      </section>
    </div>
  );
}

