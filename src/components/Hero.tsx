import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LogoTrack } from './LogoTrack';
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    scrollYProgress
  } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return <div ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black px-4 py-16 md:py-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black opacity-40" />

      <motion.div style={{
      y,
      opacity
    }} className="relative z-10 flex flex-col items-center justify-center text-center">
        <motion.h1 initial={{
        y: 100,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 1,
        ease: [0.16, 1, 0.3, 1]
      }} className="text-[11vw] sm:text-[7.5vw] md:text-[6rem] lg:text-[8rem] font-black leading-[0.8] tracking-tighter text-white mix-blend-difference">
          MODERN
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500">
            MEDIA
          </span>
        </motion.h1>

        <motion.div initial={{
        y: 50,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 1,
        delay: 0.4,
        ease: [0.16, 1, 0.3, 1]
      }} className="mt-8 md:mt-12 flex flex-col md:flex-row items-center gap-6">
          <p className="text-neutral-400 text-lg md:text-xl font-light tracking-wide uppercase">
            AI Automation Agency
          </p>
          <div className="hidden md:block w-12 h-[1px] bg-red-600" />
          <p className="text-white text-lg md:text-xl font-medium tracking-wide">
            EST. 2026
          </p>
      </motion.div>

      <motion.div initial={{
        y: 50,
      opacity: 0
    }} animate={{
        y: 0,
      opacity: 1
    }} transition={{
        duration: 1,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }} className="mt-10 max-w-3xl text-center space-y-5 text-neutral-300 px-2 sm:px-0">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-white">
            WE BUILD PRODUCTION AI SYSTEMS THAT INCREASE CONVERSION AND GROW REVENUE.
          </p>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed">
            Modern Media designs and ships end-to-end automation and analytics: 24/7 DM assistants, speed-to-lead follow-up, real-time funnel visibility, scalable AI QA, and a trusted metric foundation.
          </p>
          <p className="text-base sm:text-lg md:text-xl leading-relaxed text-neutral-400">
            Built for companies that want faster execution, fewer leaks, and measurable lift without adding headcount.
          </p>
        </motion.div>

        <LogoTrack />
      </motion.div>

    </div>;
}