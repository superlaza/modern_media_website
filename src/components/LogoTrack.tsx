import { motion } from 'framer-motion';

const logos = [
  { src: '/logos/google-analytics.svg', alt: 'Google Analytics' },
  { src: '/logos/google-ads.svg', alt: 'Google Ads' },
  { src: '/logos/google-tag-manager.svg', alt: 'Google Tag Manager' },
  { src: '/logos/google-data-studio.svg', alt: 'Google Data Studio' },
  { src: '/logos/looker-studio.svg', alt: 'Looker Studio' },
  { src: '/logos/meta.svg', alt: 'Meta' },
  { src: '/logos/facebook.png', alt: 'Facebook' },
  { src: '/logos/instagram.svg', alt: 'Instagram' },
  { src: '/logos/tiktok.svg', alt: 'TikTok' },
  { src: '/logos/linkedin.svg', alt: 'LinkedIn' },
  { src: '/logos/x-twitter.svg', alt: 'X' },
  { src: '/logos/hubspot.svg', alt: 'HubSpot' },
  { src: '/logos/pipedrive.svg', alt: 'Pipedrive' },
  { src: '/logos/semrush.svg', alt: 'Semrush' },
  { src: '/logos/hotjar.svg', alt: 'Hotjar' },
  { src: '/logos/microsoft-clarity.svg', alt: 'Microsoft Clarity' },
  { src: '/logos/zapier.svg', alt: 'Zapier' },
  { src: '/logos/slack.svg', alt: 'Slack' },
  { src: '/logos/chatgpt.svg', alt: 'ChatGPT' },
  { src: '/logos/claude.svg', alt: 'Claude' },
  { src: '/logos/gemini.svg', alt: 'Gemini' },
  { src: '/logos/make.svg', alt: 'Make' },
  { src: '/logos/n8n.svg', alt: 'n8n' },
];

export function LogoTrack() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-screen mt-10 md:mt-16 overflow-hidden -mx-4 md:mx-0 md:w-full md:max-w-3xl"
    >
      <div className="logo-track-container">
        <div className="logo-track">
          {logos.map((logo, index) => (
            <img
              key={`logo-1-${index}`}
              src={logo.src}
              alt={logo.alt}
              className="h-6 sm:h-8 md:h-10 w-auto object-contain opacity-70"
            />
          ))}
          {logos.map((logo, index) => (
            <img
              key={`logo-2-${index}`}
              src={logo.src}
              alt={logo.alt}
              className="h-6 sm:h-8 md:h-10 w-auto object-contain opacity-70"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
