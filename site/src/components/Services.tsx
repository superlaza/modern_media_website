import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { ArrowUpRight } from 'lucide-react';
const services = [{
  id: '01',
  title: 'Conversational AI',
  description: 'Instagram, WhatsApp, and web chatbots that qualify, answer FAQs, and route leads instantly - tailored to your brand voice.'
}, {
  id: '02',
  title: 'Speed-to-Lead',
  description: 'AI voice + SMS follow-up that contacts new leads within 60 seconds, recovers missed calls, and drives bookings automatically.'
}, {
  id: '03',
  title: 'Integrations',
  description: 'Calendly, CRMs, Google Sheets, Zapier/Make, and custom APIs - built to fit your real workflow (not a generic template).'
}, {
  id: '04',
  title: 'Optimization',
  description: 'Tracking, A/B testing, and conversation analytics to continuously improve conversion rate, show-up rate, and lead quality.'
}];
export function Services() {
  return <Section className="bg-black border-t border-neutral-900">
      <div className="mb-24 md:mb-32">
        <motion.h2 initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }} className="text-5xl md:text-7xl font-bold tracking-tight text-white">
          OUR EXPERTISE
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {services.map((service, index) => <motion.div key={service.id} initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: index * 0.1
      }} className="group border-t border-neutral-800 pt-8 hover:border-red-600 transition-colors duration-500">
            <div className="flex justify-between items-start mb-6">
              <span className="text-red-600 font-mono text-lg">
                {service.id}
              </span>
              <ArrowUpRight className="text-neutral-600 w-6 h-6 group-hover:text-white group-hover:rotate-45 transition-all duration-300" />
            </div>

            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">
              {service.title}
            </h3>

            <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-md group-hover:text-neutral-300 transition-colors">
              {service.description}
            </p>
          </motion.div>)}
      </div>
    </Section>;
}