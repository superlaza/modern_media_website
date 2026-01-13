import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
export function About() {
  return <Section className="bg-black">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        <div className="lg:col-span-7">
          <motion.h2 initial={{
          opacity: 0,
          y: 50
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: '-10%'
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }} className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight text-white mb-12">
            AUTOMATION SHOULD FEEL <span className="text-red-600">HUMAN.</span>
          </motion.h2>
        </div>

        <div className="lg:col-span-5 pt-4 lg:pt-24">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: '-10%'
        }} transition={{
          duration: 0.8,
          delay: 0.2,
          ease: 'easeOut'
        }} className="space-y-8">
            <p className="text-lg md:text-2xl text-neutral-300 font-light leading-relaxed">
              The best systems don't sound like robots; they feel like a helpful teammate. We combine clear conversion-first flows with real integrations (Calendly, CRMs, payments, forms, and internal tools) so your automation doesn't just "chat"... it completes the job.
            </p>
            <p className="text-lg md:text-2xl text-neutral-400 font-light leading-relaxed">
              We prioritize reliability, customization, and measurable ROI: faster response times, higher booking rates, and cleaner lead capture.
            </p>
          </motion.div>
        </div>
      </div>
    </Section>;
}