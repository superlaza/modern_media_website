import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
import { Contact } from './Contact';

const expertise = [{
  id: '01',
  title: 'Conversational AI',
  description: 'Instagram, WhatsApp, and web chatbots that qualify, answer FAQs, and route leads instantly — tailored to your brand voice.'
}, {
  id: '02',
  title: 'Speed-to-Lead',
  description: 'AI voice + SMS follow-up that contacts new leads within 60 seconds, recovers missed calls, and drives bookings automatically.'
}, {
  id: '03',
  title: 'Integrations',
  description: 'Calendly, CRMs, Google Sheets, Zapier/Make, and custom APIs — built to fit your real workflow (not a generic template).'
}, {
  id: '04',
  title: 'Optimization',
  description: 'Tracking, A/B testing, and conversation analytics to continuously improve conversion rate, show-up rate, and lead quality.'
}];

export function ChatbotLanding() {
  return <main className="bg-black min-h-screen w-full text-white selection:bg-red-600 selection:text-white overflow-x-hidden">
      <header className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black px-4 py-16 md:py-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black opacity-40" />

        <motion.div initial={{
        y: 100,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 1,
        ease: [0.16, 1, 0.3, 1]
      }} className="relative z-10 max-w-4xl text-center space-y-6">
          <p className="text-xs sm:text-sm md:text-base tracking-[0.4em] text-neutral-500 uppercase">
            Chatbot & Automation Landing
          </p>
          <h1 className="text-[10vw] sm:text-[8vw] md:text-6xl lg:text-7xl font-black leading-[0.9] tracking-tight text-white">
            AUTOMATION SHOULD FEEL HUMAN.
          </h1>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-neutral-300">
            The best systems don't sound like robots; they feel like a helpful teammate. We combine clear conversion-first flows with real integrations (Calendly, CRMs, payments, forms, and internal tools) so your automation doesn't just "chat"... it completes the job.
          </p>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-neutral-400">
            We prioritize reliability, customization, and measurable ROI: faster response times, higher booking rates, and cleaner lead capture.
          </p>
        </motion.div>
      </header>

      <Section className="bg-black">
        <div className="space-y-6 mb-12">
          <p className="text-sm md:text-base tracking-[0.4em] text-neutral-500 uppercase">
            Our Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Purpose-built automation that ships, measures, and iterates.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {expertise.map(item => <div key={item.id} className="border border-neutral-800 rounded-2xl p-6 bg-gradient-to-br from-neutral-950 to-neutral-900/40 hover:border-red-600 transition-colors duration-300">
              <p className="text-neutral-500 font-mono text-sm mb-3">{item.id}</p>
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3 tracking-tight">
                {item.title}
              </h3>
              <p className="text-neutral-400 text-lg leading-relaxed">
                {item.description}
              </p>
            </div>)}
        </div>
      </Section>

      <Contact />
    </main>;
}

