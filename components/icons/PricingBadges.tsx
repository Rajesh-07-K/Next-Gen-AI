export function BadgeStarter({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Starter tier badge" role="img">
      <circle cx="40" cy="40" r="36" fill="#1E2A4A" stroke="#6B7AA1" strokeWidth="2" />
      <circle cx="40" cy="40" r="28" fill="#0F1629" />
      <path d="M40 26 L43.5 36.5 H54.5 L46 43.5 L49.5 54 L40 47.5 L30.5 54 L34 43.5 L25.5 36.5 H36.5 Z"
        fill="#6B7AA1" />
      <text x="40" y="68" textAnchor="middle" fill="#6B7AA1" fontSize="8" fontFamily="'Space Grotesk',sans-serif" fontWeight="600">STARTER</text>
    </svg>
  );
}

export function BadgePro({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Pro tier badge" role="img">
      <circle cx="40" cy="40" r="36" fill="#2D1B69" stroke="#6C3AFA" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="28" fill="#1a0a3c" />
      <circle cx="40" cy="40" r="36" stroke="#6C3AFA" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
      <path d="M40 24 L44.7 36.3 H57.5 L47.4 43.7 L52.1 56 L40 49 L27.9 56 L32.6 43.7 L22.5 36.3 H35.3 Z"
        fill="url(#proGold)" />
      <defs>
        <linearGradient id="proGold" x1="22" y1="24" x2="58" y2="56">
          <stop offset="0%" stopColor="#6C3AFA" />
          <stop offset="100%" stopColor="#00D4FF" />
        </linearGradient>
      </defs>
      <text x="40" y="68" textAnchor="middle" fill="#6C3AFA" fontSize="8" fontFamily="'Space Grotesk',sans-serif" fontWeight="700">PRO</text>
    </svg>
  );
}

export function BadgeEnterprise({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Enterprise tier badge" role="img">
      <defs>
        <linearGradient id="entGrad" x1="4" y1="4" x2="76" y2="76">
          <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#6C3AFA" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#entGrad)" stroke="#00D4FF" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="28" fill="#080B14" />
      {/* Diamond shape */}
      <path d="M40 22 L56 40 L40 58 L24 40 Z" fill="#00D4FF" fillOpacity="0.2" stroke="#00D4FF" strokeWidth="1.5" />
      <path d="M40 28 L52 40 L40 52 L28 40 Z" fill="#6C3AFA" fillOpacity="0.4" />
      <circle cx="40" cy="40" r="5" fill="#00D4FF" />
      <text x="40" y="70" textAnchor="middle" fill="#00D4FF" fontSize="7" fontFamily="'Space Grotesk',sans-serif" fontWeight="700">ENTERPRISE</text>
    </svg>
  );
}
