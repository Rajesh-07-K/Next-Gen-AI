export default function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NeuralFlow AI neural network visualization"
      role="img"
    >
      <defs>
        <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6C3AFA" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6C3AFA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
        </radialGradient>
        <filter id="blur-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6C3AFA" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
      </defs>

      {/* Background glow blobs */}
      <ellipse cx="300" cy="250" rx="200" ry="180" fill="url(#glow1)" />
      <ellipse cx="420" cy="180" rx="120" ry="100" fill="url(#glow2)" />

      {/* Grid lines */}
      {[100, 200, 300, 400, 500].map((x) => (
        <line key={`vl-${x}`} x1={x} y1="50" x2={x} y2="450" stroke="#1E2A4A" strokeWidth="1" />
      ))}
      {[100, 200, 300, 400].map((y) => (
        <line key={`hl-${y}`} x1="50" y1={y} x2="550" y2={y} stroke="#1E2A4A" strokeWidth="1" />
      ))}

      {/* Layer 1 nodes (input) */}
      <circle cx="120" cy="150" r="14" fill="#0F1629" stroke="#6C3AFA" strokeWidth="2" filter="url(#blur-glow)" />
      <circle cx="120" cy="250" r="14" fill="#0F1629" stroke="#6C3AFA" strokeWidth="2" filter="url(#blur-glow)" />
      <circle cx="120" cy="350" r="14" fill="#0F1629" stroke="#6C3AFA" strokeWidth="2" filter="url(#blur-glow)" />

      {/* Layer 2 nodes (hidden 1) */}
      <circle cx="250" cy="120" r="16" fill="#1a0a3c" stroke="#6C3AFA" strokeWidth="2.5" filter="url(#blur-glow)" />
      <circle cx="250" cy="220" r="16" fill="#1a0a3c" stroke="#00D4FF" strokeWidth="2.5" filter="url(#blur-glow)" />
      <circle cx="250" cy="320" r="16" fill="#1a0a3c" stroke="#6C3AFA" strokeWidth="2.5" filter="url(#blur-glow)" />
      <circle cx="250" cy="400" r="16" fill="#1a0a3c" stroke="#00D4FF" strokeWidth="2.5" filter="url(#blur-glow)" />

      {/* Layer 3 nodes (hidden 2) */}
      <circle cx="380" cy="160" r="18" fill="#1a0a3c" stroke="#00D4FF" strokeWidth="3" filter="url(#blur-glow)" />
      <circle cx="380" cy="280" r="18" fill="#1a0a3c" stroke="#6C3AFA" strokeWidth="3" filter="url(#blur-glow)" />
      <circle cx="380" cy="370" r="18" fill="#1a0a3c" stroke="#00D4FF" strokeWidth="3" filter="url(#blur-glow)" />

      {/* Output node */}
      <circle cx="490" cy="250" r="22" fill="#6C3AFA" stroke="#00D4FF" strokeWidth="3" filter="url(#blur-glow)" />
      <circle cx="490" cy="250" r="32" stroke="#6C3AFA" strokeWidth="1.5" strokeOpacity="0.3" />
      <circle cx="490" cy="250" r="44" stroke="#6C3AFA" strokeWidth="1" strokeOpacity="0.15" />

      {/* Connections L1→L2 */}
      {[[120,150,250,120],[120,150,250,220],[120,150,250,320],
        [120,250,250,120],[120,250,250,220],[120,250,250,320],[120,250,250,400],
        [120,350,250,220],[120,350,250,320],[120,350,250,400]].map(([x1,y1,x2,y2], i) => (
        <line key={`l1-${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="url(#lineGrad)" strokeWidth="1" strokeOpacity="0.25" />
      ))}

      {/* Connections L2→L3 */}
      {[[250,120,380,160],[250,120,380,280],
        [250,220,380,160],[250,220,380,280],[250,220,380,370],
        [250,320,380,160],[250,320,380,280],[250,320,380,370],
        [250,400,380,280],[250,400,380,370]].map(([x1,y1,x2,y2], i) => (
        <line key={`l2-${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="url(#lineGrad)" strokeWidth="1.2" strokeOpacity="0.3" />
      ))}

      {/* Connections L3→Output */}
      {[[380,160,490,250],[380,280,490,250],[380,370,490,250]].map(([x1,y1,x2,y2], i) => (
        <line key={`l3-${i}`} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="url(#lineGrad)" strokeWidth="2" strokeOpacity="0.6" />
      ))}

      {/* Animated pulse dots on key connections */}
      <circle r="4" fill="#00D4FF" opacity="0.9">
        <animateMotion dur="2s" repeatCount="indefinite">
          <mpath href="#path1" />
        </animateMotion>
      </circle>
      <path id="path1" d="M 120 250 L 380 160 L 490 250" fill="none" />

      <circle r="3" fill="#6C3AFA" opacity="0.9">
        <animateMotion dur="2.5s" repeatCount="indefinite" begin="0.8s">
          <mpath href="#path2" />
        </animateMotion>
      </circle>
      <path id="path2" d="M 120 350 L 250 220 L 380 370 L 490 250" fill="none" />

      {/* Inner glow on output node */}
      <circle cx="490" cy="250" r="10" fill="#00D4FF" opacity="0.6" />
      <circle cx="490" cy="250" r="5" fill="#ffffff" opacity="0.9" />

      {/* Data labels */}
      <text x="95" y="108" fill="#6B7AA1" fontSize="9" fontFamily="monospace">INPUT</text>
      <text x="230" y="100" fill="#6B7AA1" fontSize="9" fontFamily="monospace">HIDDEN</text>
      <text x="358" y="140" fill="#6B7AA1" fontSize="9" fontFamily="monospace">DEEP</text>
      <text x="474" y="210" fill="#00D4FF" fontSize="9" fontFamily="monospace">OUTPUT</text>
    </svg>
  );
}
