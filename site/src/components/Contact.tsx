import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
export function Contact() {
  return <Section className="bg-black min-h-[80vh] flex flex-col justify-between">
      <div>
        <motion.p initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} className="text-red-600 font-medium tracking-widest uppercase mb-8">
          Start a Project
        </motion.p>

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
      }} className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tight mb-12 sm:mb-16">
          LET'S BUILD <br />
          SYSTEMS THAT <span className="text-neutral-700">SCALE.</span>
        </motion.h2>

        <motion.a href="mailto:info@modernmedia.agency" initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        delay: 0.4,
        duration: 0.8
      }} className="inline-block text-2xl sm:text-3xl md:text-5xl font-light text-white border-b-2 border-red-600 pb-2 hover:text-red-600 hover:border-white transition-all duration-300">
          info@modernmedia.agency
        </motion.a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-24 border-t border-neutral-900 mt-auto">
        <div>
          <h4 className="text-white font-bold mb-4">Socials</h4>
          <ul className="space-y-2 text-neutral-400 text-base sm:text-lg">
            <li className="hover:text-white cursor-pointer transition-colors">
              <a href="https://www.instagram.com/modernmedia.m2/?hl=en" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                Instagram (@modernmedia.m2)
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-4">Location</h4>
          <p className="text-neutral-400">Remote — Orlando, FL • Medellín, CO</p>
        </div>
        <div className="md:text-right">
          <p className="text-neutral-600 text-sm">
            © 2026 Modern Media.
            <br />
            All rights reserved.
          </p>
        </div>
      </div>
    </Section>;
}