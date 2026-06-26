export default function NeuralFlowLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      width="160"
      height="36"
      viewBox="0 0 160 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NeuralFlow AI"
      role="img"
    >
      {/* Neural node cluster */}
      <circle cx="10" cy="18" r="3.5" fill="#6C3AFA" />
      <circle cx="22" cy="10" r="3" fill="#00D4FF" />
      <circle cx="22" cy="26" r="3" fill="#00D4FF" />
      <circle cx="34" cy="18" r="3.5" fill="#6C3AFA" />
      {/* Connection lines */}
      <line x1="13.5" y1="18" x2="19" y2="10" stroke="#6C3AFA" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="13.5" y1="18" x2="19" y2="26" stroke="#6C3AFA" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="25" y1="10" x2="30.5" y2="18" stroke="#00D4FF" strokeWidth="1.5" strokeOpacity="0.7" />
      <line x1="25" y1="26" x2="30.5" y2="18" stroke="#00D4FF" strokeWidth="1.5" strokeOpacity="0.7" />
      {/* Pulse ring on main node */}
      <circle cx="10" cy="18" r="6" stroke="#6C3AFA" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="34" cy="18" r="6" stroke="#6C3AFA" strokeWidth="1" strokeOpacity="0.3" />
      {/* Wordmark */}
      <text x="46" y="23" fontFamily="'Space Grotesk', sans-serif" fontWeight="700" fontSize="16" fill="#E8EAF6">
        NeuralFlow
      </text>
      <text x="131" y="23" fontFamily="'Space Grotesk', sans-serif" fontWeight="700" fontSize="16" fill="#6C3AFA">
        AI
      </text>
    </svg>
  );
}
