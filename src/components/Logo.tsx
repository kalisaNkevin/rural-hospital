import { motion } from 'motion/react';

interface LogoProps {
  variant?: 'default' | 'minimal' | 'full' | 'animated' | 'character';
  className?: string;
}

export function Logo({ variant = 'default', className = '' }: LogoProps) {
  if (variant === 'character') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background glow */}
          <circle cx="60" cy="60" r="55" fill="url(#character-glow)" opacity="0.3" />
          
          {/* Character body base - formed from K shape */}
          <g filter="url(#character-shadow)">
            {/* Main body (K base) */}
            <path d="M45 30 L50 30 L50 50 L50 70 L45 70 Z" fill="url(#body-gradient)" />
            
            {/* Right arm extending from K diagonal */}
            <path d="M50 45 L65 30 L70 33 L55 48 Z" fill="url(#arm-gradient)" />
            
            {/* Right leg from K lower diagonal */}
            <path d="M50 55 L70 75 L65 80 L50 65 Z" fill="url(#leg-gradient)" />
            
            {/* Left side - mirror K creating symmetry */}
            <path d="M45 45 L30 30 L25 33 L40 48 Z" fill="url(#arm-gradient)" />
            <path d="M45 55 L25 75 L30 80 L45 65 Z" fill="url(#leg-gradient)" />
          </g>
          
          {/* Central N character element - forming the torso pattern */}
          <g filter="url(#inner-glow)">
            <path d="M42 42 L48 42 L48 46 L54 42 L58 42 L58 58 L54 58 L54 54 L48 58 L42 58 Z" 
                  fill="#fbbf24" 
                  stroke="#f59e0b" 
                  strokeWidth="1" />
          </g>
          
          {/* Anime-style head/face */}
          <g filter="url(#head-shadow)">
            {/* Head circle */}
            <circle cx="47" cy="20" r="12" fill="url(#head-gradient)" stroke="#1e1b4b" strokeWidth="2" />
            
            {/* Anime eyes */}
            <ellipse cx="44" cy="19" rx="2" ry="3" fill="#1e1b4b" />
            <ellipse cx="50" cy="19" rx="2" ry="3" fill="#1e1b4b" />
            <circle cx="44.5" cy="18.5" r="0.8" fill="white" />
            <circle cx="50.5" cy="18.5" r="0.8" fill="white" />
            
            {/* Smile */}
            <path d="M43 22 Q47 24 51 22" stroke="#1e1b4b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            
            {/* Hair spikes inspired by K angles */}
            <path d="M42 12 L40 8 L42 10" fill="#6366f1" />
            <path d="M47 10 L47 5 L48 8" fill="#6366f1" />
            <path d="M52 12 L54 8 L52 10" fill="#6366f1" />
          </g>
          
          {/* Energy effects - anime style */}
          <g opacity="0.7">
            {/* Speed lines */}
            <path d="M75 35 L85 32" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <path d="M76 42 L88 40" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <path d="M75 49 L86 48" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
            
            <path d="M20 35 L10 32" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 42 L7 40" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
            <path d="M20 49 L9 48" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" />
            
            {/* Energy sparkles */}
            <circle cx="72" cy="28" r="1.5" fill="#fbbf24" />
            <circle cx="78" cy="38" r="2" fill="#fbbf24" />
            <circle cx="23" cy="28" r="1.5" fill="#6366f1" />
            <circle cx="17" cy="38" r="2" fill="#6366f1" />
            
            {/* Star sparkles */}
            <path d="M82 55 L83 57 L85 57 L83.5 58.5 L84 60 L82 59 L80 60 L80.5 58.5 L79 57 L81 57 Z" fill="#d946ef" />
            <path d="M13 55 L14 57 L16 57 L14.5 58.5 L15 60 L13 59 L11 60 L11.5 58.5 L10 57 L12 57 Z" fill="#8b5cf6" />
          </g>
          
          {/* Bottom text banner */}
          <rect x="20" y="85" width="75" height="20" rx="10" fill="url(#banner-gradient)" opacity="0.9" />
          <text x="57.5" y="97" textAnchor="middle" fill="white" fontSize="10" fontWeight="700" fontFamily="system-ui">
            KNK
          </text>
          
          {/* Decorative circles around character */}
          <circle cx="35" cy="70" r="3" fill="#6366f1" opacity="0.6" />
          <circle cx="60" cy="72" r="3" fill="#fbbf24" opacity="0.6" />
          <circle cx="47" cy="78" r="2" fill="#d946ef" opacity="0.6" />
          
          <defs>
            <radialGradient id="character-glow" cx="50%" cy="50%" r="50%">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="transparent" />
            </radialGradient>
            
            <linearGradient id="body-gradient" x1="45" y1="30" x2="50" y2="70" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="0.5" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
            
            <linearGradient id="arm-gradient" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#d946ef" />
            </linearGradient>
            
            <linearGradient id="leg-gradient" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="1" stopColor="#3b82f6" />
            </linearGradient>
            
            <linearGradient id="head-gradient" x1="35" y1="8" x2="59" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fef3c7" />
              <stop offset="1" stopColor="#fde68a" />
            </linearGradient>
            
            <linearGradient id="banner-gradient" x1="20" y1="85" x2="95" y2="105" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1e1b4b" />
              <stop offset="1" stopColor="#581c87" />
            </linearGradient>
            
            <filter id="character-shadow">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.4"/>
            </filter>
            
            <filter id="head-shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.3"/>
            </filter>
            
            <filter id="inner-glow">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    );
  }
  
  if (variant === 'minimal') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background */}
          <circle cx="32" cy="32" r="32" fill="url(#minimal-bg)" />
          
          {/* Simplified anime character silhouette */}
          <g filter="url(#minimal-shadow)">
            {/* Head */}
            <circle cx="32" cy="18" r="8" fill="url(#minimal-head)" stroke="#1e1b4b" strokeWidth="1.5" />
            
            {/* Body K shape */}
            <path d="M29 26 L32 26 L32 40 L29 40 Z" fill="white" />
            <path d="M32 30 L38 24 L40 26 L34 32 Z" fill="white" />
            <path d="M32 34 L40 42 L38 44 L32 38 Z" fill="white" />
            
            {/* N accent on chest */}
            <rect x="28" y="30" width="5" height="6" rx="1" fill="#fbbf24" />
            
            {/* Simple eyes */}
            <circle cx="30" cy="18" r="1" fill="#1e1b4b" />
            <circle cx="34" cy="18" r="1" fill="#1e1b4b" />
          </g>
          
          {/* Sparkles */}
          <circle cx="20" cy="20" r="1.5" fill="#fbbf24" opacity="0.8" />
          <circle cx="44" cy="22" r="1.5" fill="#d946ef" opacity="0.8" />
          <circle cx="32" cy="50" r="1" fill="#6366f1" opacity="0.8" />
          
          <defs>
            <linearGradient id="minimal-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="0.5" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#d946ef" />
            </linearGradient>
            
            <radialGradient id="minimal-head" cx="50%" cy="30%" r="60%">
              <stop stopColor="#fef3c7" />
              <stop offset="1" stopColor="#fde68a" />
            </radialGradient>
            
            <filter id="minimal-shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
            </filter>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === 'animated') {
    return (
      <motion.div 
        className={`inline-flex items-center gap-4 ${className}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Animated energy ring */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#animated-ring)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="8 8"
            initial={{ rotate: 0, scale: 0.9 }}
            animate={{ rotate: 360, scale: [0.9, 1, 0.9] }}
            transition={{ 
              rotate: { duration: 15, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            style={{ originX: '50px', originY: '50px' }}
            opacity="0.5"
          />
          
          {/* Main character */}
          <motion.g
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          >
            {/* Body from K */}
            <motion.path 
              d="M43 28 L47 28 L47 55 L43 55 Z" 
              fill="url(#animated-body)"
              animate={{ scaleY: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: '45px', originY: '41.5px' }}
            />
            
            {/* Arms - K diagonals */}
            <motion.path 
              d="M47 35 L58 24 L62 27 L51 38 Z" 
              fill="url(#animated-arm)"
              animate={{ rotate: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: '54px', originY: '31px' }}
            />
            <motion.path 
              d="M43 35 L32 24 L28 27 L39 38 Z" 
              fill="url(#animated-arm)"
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: '36px', originY: '31px' }}
            />
            
            {/* Legs */}
            <path d="M47 48 L62 63 L58 67 L47 54 Z" fill="url(#animated-leg)" />
            <path d="M43 48 L28 63 L32 67 L43 54 Z" fill="url(#animated-leg)" />
            
            {/* N chest emblem */}
            <motion.g
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ originX: '45px', originY: '42px' }}
            >
              <path d="M41 40 L44 40 L44 43 L47 40 L50 40 L50 48 L47 48 L47 45 L44 48 L41 48 Z" 
                    fill="#fbbf24" 
                    stroke="#f59e0b" 
                    strokeWidth="1" />
            </motion.g>
          </motion.g>
          
          {/* Anime head with bounce */}
          <motion.g
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
          >
            <motion.circle 
              cx="45" 
              cy="18" 
              r="10" 
              fill="url(#animated-head)" 
              stroke="#1e1b4b" 
              strokeWidth="2"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Anime eyes with blink */}
            <motion.g
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              style={{ originY: '17px' }}
            >
              <ellipse cx="42" cy="17" rx="1.5" ry="2.5" fill="#1e1b4b" />
              <ellipse cx="48" cy="17" rx="1.5" ry="2.5" fill="#1e1b4b" />
            </motion.g>
            
            {/* Eye highlights */}
            <circle cx="42.5" cy="16.5" r="0.7" fill="white" />
            <circle cx="48.5" cy="16.5" r="0.7" fill="white" />
            
            {/* Happy smile */}
            <path d="M41 20 Q45 22 49 20" stroke="#1e1b4b" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            
            {/* Hair spikes */}
            <path d="M40 10 L38 6 L40 8" fill="#6366f1" />
            <path d="M45 8 L45 3 L46 6" fill="#6366f1" />
            <path d="M50 10 L52 6 L50 8" fill="#6366f1" />
          </motion.g>
          
          {/* Animated sparkles */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{ originX: '50px', originY: '50px' }}
          >
            <motion.circle 
              cx="70" 
              cy="30" 
              r="2" 
              fill="#fbbf24"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.circle 
              cx="20" 
              cy="35" 
              r="2" 
              fill="#d946ef"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
            />
            <motion.circle 
              cx="50" 
              cy="75" 
              r="1.5" 
              fill="#6366f1"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
            />
          </motion.g>
          
          {/* Energy lines */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <path d="M68 40 L78 38" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <path d="M22 40 L12 38" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          </motion.g>
          
          <defs>
            <linearGradient id="animated-ring" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fbbf24" />
              <stop offset="0.5" stopColor="#d946ef" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
            
            <linearGradient id="animated-body" x1="43" y1="28" x2="47" y2="55" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="0.5" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
            
            <linearGradient id="animated-arm" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#d946ef" />
            </linearGradient>
            
            <linearGradient id="animated-leg" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366f1" />
              <stop offset="1" stopColor="#3b82f6" />
            </linearGradient>
            
            <radialGradient id="animated-head" cx="45%" cy="30%" r="70%">
              <stop stopColor="#fef3c7" />
              <stop offset="1" stopColor="#fde68a" />
            </radialGradient>
          </defs>
        </svg>
        
        <motion.div 
          className="flex flex-col gap-1"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <span className="text-gray-900 tracking-tight">Kalisa Ngabo Kevin</span>
          <span className="text-xs text-gray-500">Anime-Style Portfolio</span>
        </motion.div>
      </motion.div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex items-center gap-4 ${className}`}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Background circle with gradient */}
          <circle cx="45" cy="45" r="44" fill="url(#full-bg)" />
          <circle cx="45" cy="45" r="42" fill="url(#full-inner)" />
          
          {/* Character mascot */}
          <g filter="url(#full-shadow)">
            {/* Body structure from K */}
            <path d="M40 32 L44 32 L44 52 L40 52 Z" fill="url(#full-body)" />
            
            {/* Arms extending */}
            <path d="M44 37 L54 27 L57 30 L47 40 Z" fill="url(#full-limb)" />
            <path d="M40 37 L30 27 L27 30 L37 40 Z" fill="url(#full-limb)" />
            
            {/* Legs */}
            <path d="M44 45 L57 58 L54 61 L44 50 Z" fill="url(#full-limb)" />
            <path d="M40 45 L27 58 L30 61 L40 50 Z" fill="url(#full-limb)" />
            
            {/* N emblem on torso */}
            <g filter="url(#emblem-glow)">
              <path d="M38 38 L41 38 L41 42 L44 38 L47 38 L47 46 L44 46 L44 42 L41 46 L38 46 Z" 
                    fill="#fbbf24" 
                    stroke="#f59e0b" 
                    strokeWidth="1" />
            </g>
          </g>
          
          {/* Anime head */}
          <g filter="url(#head-filter)">
            <circle cx="42" cy="21" r="9" fill="url(#full-face)" stroke="#1e1b4b" strokeWidth="1.8" />
            
            {/* Anime eyes - large and expressive */}
            <ellipse cx="39.5" cy="20" rx="1.8" ry="2.8" fill="#1e1b4b" />
            <ellipse cx="44.5" cy="20" rx="1.8" ry="2.8" fill="#1e1b4b" />
            <circle cx="40" cy="19.2" r="0.8" fill="white" />
            <circle cx="45" cy="19.2" r="0.8" fill="white" />
            
            {/* Happy expression */}
            <path d="M38.5 23 Q42 25 45.5 23" stroke="#1e1b4b" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path d="M37 19 Q37.5 18.5 38 19" stroke="#1e1b4b" strokeWidth="0.8" fill="none" strokeLinecap="round" />
            <path d="M46 19 Q46.5 18.5 47 19" stroke="#1e1b4b" strokeWidth="0.8" fill="none" strokeLinecap="round" />
            
            {/* Anime hair with K-inspired spikes */}
            <path d="M38 13 L36 8 L38 11" fill="#6366f1" />
            <path d="M42 11 L42 6 L43 9" fill="#6366f1" />
            <path d="M46 13 L48 8 L46 11" fill="#6366f1" />
            <path d="M34 16 L31 13 L33 15" fill="#8b5cf6" />
            <path d="M50 16 L53 13 L51 15" fill="#8b5cf6" />
          </g>
          
          {/* Anime effects */}
          <g opacity="0.8">
            {/* Action lines */}
            <path d="M62 33 L70 30" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M63 40 L72 38" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
            <path d="M20 33 L12 30" stroke="#6366f1" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M19 40 L10 38" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
            
            {/* Sparkle stars */}
            <path d="M66 25 L67 27 L69 27 L67.5 28.5 L68 30.5 L66 29.5 L64 30.5 L64.5 28.5 L63 27 L65 27 Z" fill="#fbbf24" />
            <path d="M18 25 L19 27 L21 27 L19.5 28.5 L20 30.5 L18 29.5 L16 30.5 L16.5 28.5 L15 27 L17 27 Z" fill="#d946ef" />
            
            {/* Energy particles */}
            <circle cx="58" cy="48" r="2" fill="#d946ef" opacity="0.7" />
            <circle cx="26" cy="48" r="2" fill="#6366f1" opacity="0.7" />
            <circle cx="42" cy="65" r="1.5" fill="#fbbf24" opacity="0.7" />
          </g>
          
          {/* Bottom banner with initials */}
          <rect x="20" y="70" width="50" height="14" rx="7" fill="url(#banner-bg)" stroke="#1e1b4b" strokeWidth="1" />
          <text x="45" y="79" textAnchor="middle" fill="white" fontSize="8" fontWeight="700" fontFamily="system-ui, -apple-system">
            K•N•K
          </text>
          
          <defs>
            <linearGradient id="full-bg" x1="0" y1="0" x2="90" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1e1b4b" />
              <stop offset="1" stopColor="#581c87" />
            </linearGradient>
            
            <radialGradient id="full-inner" cx="45" cy="45" r="42">
              <stop stopColor="#8b5cf6" />
              <stop offset="0.6" stopColor="#6366f1" />
              <stop offset="1" stopColor="#4f46e5" />
            </radialGradient>
            
            <linearGradient id="full-body" x1="40" y1="32" x2="44" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a5b4fc" />
              <stop offset="0.5" stopColor="#818cf8" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
            
            <linearGradient id="full-limb" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c4b5fd" />
              <stop offset="1" stopColor="#a78bfa" />
            </linearGradient>
            
            <radialGradient id="full-face" cx="40%" cy="30%" r="70%">
              <stop stopColor="#fef9c3" />
              <stop offset="1" stopColor="#fde047" />
            </radialGradient>
            
            <linearGradient id="banner-bg" x1="20" y1="70" x2="70" y2="84" gradientUnits="userSpaceOnUse">
              <stop stopColor="#312e81" />
              <stop offset="1" stopColor="#1e1b4b" />
            </linearGradient>
            
            <filter id="full-shadow">
              <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.4"/>
            </filter>
            
            <filter id="head-filter">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.3"/>
            </filter>
            
            <filter id="emblem-glow">
              <feGaussianBlur stdDeviation="1.5" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
        
        <div className="flex flex-col gap-1">
          <span className="text-gray-900 tracking-tight">Kalisa Ngabo Kevin</span>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Anime Mascot</span>
            <span className="w-1 h-1 rounded-full bg-gray-400"></span>
            <span>KNK</span>
          </div>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background */}
        <circle cx="35" cy="35" r="35" fill="url(#default-bg)" />
        
        {/* Character design */}
        <g filter="url(#default-shadow)">
          {/* Body from K structure */}
          <path d="M32 24 L35 24 L35 42 L32 42 Z" fill="white" />
          <path d="M35 29 L42 22 L45 25 L38 32 Z" fill="white" />
          <path d="M35 34 L45 44 L42 47 L35 40 Z" fill="white" />
          
          {/* N accent */}
          <path d="M31 30 L33 30 L33 33 L35 30 L37 30 L37 36 L35 36 L35 33 L33 36 L31 36 Z" 
                fill="#fbbf24" 
                stroke="#f59e0b" 
                strokeWidth="0.5" />
        </g>
        
        {/* Anime head */}
        <circle cx="33.5" cy="16" r="7" fill="url(#default-face)" stroke="#1e1b4b" strokeWidth="1.5" />
        <ellipse cx="31.5" cy="15.5" rx="1.2" ry="2" fill="#1e1b4b" />
        <ellipse cx="35.5" cy="15.5" rx="1.2" ry="2" fill="#1e1b4b" />
        <circle cx="32" cy="15" r="0.5" fill="white" />
        <circle cx="36" cy="15" r="0.5" fill="white" />
        <path d="M31 17.5 Q33.5 19 36 17.5" stroke="#1e1b4b" strokeWidth="1" fill="none" strokeLinecap="round" />
        
        {/* Hair */}
        <path d="M30 10 L28 7 L30 9" fill="#6366f1" />
        <path d="M33.5 9 L33.5 5 L34 8" fill="#6366f1" />
        <path d="M37 10 L39 7 L37 9" fill="#6366f1" />
        
        {/* Effects */}
        <circle cx="50" cy="25" r="1.5" fill="#fbbf24" opacity="0.7" />
        <circle cx="18" cy="28" r="1.5" fill="#d946ef" opacity="0.7" />
        <circle cx="35" cy="52" r="1" fill="#6366f1" opacity="0.7" />
        
        {/* KNK badge */}
        <rect x="22" y="50" width="26" height="10" rx="5" fill="#1e1b4b" opacity="0.9" />
        <text x="35" y="57" textAnchor="middle" fill="#fbbf24" fontSize="6" fontWeight="700" fontFamily="system-ui">
          KNK
        </text>
        
        <defs>
          <linearGradient id="default-bg" x1="0" y1="0" x2="70" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="0.5" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#d946ef" />
          </linearGradient>
          
          <radialGradient id="default-face" cx="40%" cy="30%" r="70%">
            <stop stopColor="#fef3c7" />
            <stop offset="1" stopColor="#fde68a" />
          </radialGradient>
          
          <filter id="default-shadow">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.3"/>
          </filter>
        </defs>
      </svg>
      
      <span className="text-gray-900 tracking-tight">Kalisa Ngabo Kevin</span>
    </div>
  );
}
