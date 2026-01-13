import React from 'react';
import { motion } from 'framer-motion';
import { Section } from './ui/Section';
const caseStudies = [{
  label: 'DM',
  title: '24/7 AI INSTAGRAM DM ASSISTANT',
  category: 'Health & Wellness Coach • Calendly booking pipeline',
  year: '2026',
  summary: 'Built an AI Instagram DM assistant for a 15k+ follower wellness coach to instantly answer FAQs from a tailored knowledge base, qualify prospects conversationally, capture contact info, and book discovery calls via Calendly in the coach’s warm voice. Handles 50+ daily inquiries with no missed overnight DMs, consistent follow-up, and a fully automated booking pipeline.'
}, {
  label: 'FUNNEL',
  title: 'REAL-TIME FUNNEL VISIBILITY',
  category: 'Ads → checkout → payments → retention',
  year: '2025',
  summary: 'Connected ad spend through checkout, payments, rebills, refunds, chargebacks, and cancellations into one live view. Teams could diagnose drops instantly, cut guesswork, and ship fixes faster—creating tighter accountability and protecting revenue.'
}, {
  label: 'QA',
  title: 'AUTOMATED AI CALL QA',
  category: 'LLM eval + sentiment + CRM verification',
  year: '2026',
  summary: 'Built an AI call-QA system that blends LLM eval, offline sentiment, and CRM lookups to auto-score ~450 calls/day (vs 36 manual). In a 549-call benchmark, autoscores matched human QA ~88% with review workflows for edge cases. Estimated run cost: under $100/month.'
}, {
  label: 'PRIVACY',
  title: 'OPT-OUT AUTOMATION',
  category: 'HelpScout intake + identity extraction + safe auto-processing',
  year: '2026',
  summary: 'Automated HelpScout opt-out requests by classifying true opt-outs, extracting identity details from text/images, and matching records via search APIs while safely flagging ambiguous cases. At ~4,500 emails/day (3,870 opt-outs/day), automation covers ~75%, cutting annual labor by ~$0.6M–$0.9M.'
}, {
  label: 'DATA',
  title: 'REDSHIFT + DBT SEMANTIC LAYER',
  category: 'Analytics foundation for consistent metrics',
  year: '2025',
  summary: 'Rebuilt analytics with S3→Redshift pipelines for ads/CRM, added dbt semantic models, backfill-safe syncs, refund corrections, and automated data QA. Trusted, consistent metrics enabled high-impact pricing and product optimizations, driving ~10% revenue growth.'
}];
export function Portfolio() {
  return <Section className="bg-black">
      <div className="mb-24">
        <motion.h2 initial={{
        opacity: 0,
        x: -50
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }} className="text-[10vw] leading-[0.85] font-black text-white tracking-tighter uppercase">
          Selected
          <br />
          <span className="text-neutral-800">Work</span>
        </motion.h2>
      </div>

      <div className="space-y-32">
        <div className="space-y-16 pt-4">
          {caseStudies.map(study => <CaseStudyCard key={study.title} study={study} />)}
        </div>
      </div>
    </Section>;
}

type CaseStudy = {
  label: string;
  title: string;
  category: string;
  year: string;
  summary: string;
};
function CaseStudyCard({
  study
}: {
  study: CaseStudy;
}) {
  return <div className="group relative border-b border-neutral-800 pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start">
        <div>
          <p className="text-sm md:text-base tracking-[0.4em] text-neutral-500 uppercase mb-4">
            {study.label}
          </p>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors duration-300 tracking-tight">
            {study.title}
          </h3>
          <p className="text-xl text-neutral-400">{study.category}</p>
        </div>
        <div className="mt-4 md:mt-0">
          <span className="text-lg font-mono text-neutral-500">
            {study.year}
          </span>
        </div>
      </div>
      <p className="text-neutral-400 text-lg leading-relaxed mt-4">
        {study.summary}
      </p>
    </div>;
}