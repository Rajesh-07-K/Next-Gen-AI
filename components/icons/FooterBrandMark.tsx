export default function FooterBrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      width="120"
      height="28"
      viewBox="0 0 120 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NeuralFlow AI footer brand mark"
      role="img"
    >
      {/* Compact neural mark */}
      <circle cx="8" cy="14" r="3" fill="#6C3AFA" opacity="0.8" />
      <circle cx="16" cy="8" r="2.5" fill="#00D4FF" opacity="0.7" />
      <circle cx="16" cy="20" r="2.5" fill="#00D4FF" opacity="0.7" />
      <circle cx="24" cy="14" r="3" fill="#6C3AFA" opacity="0.8" />
      <line x1="11" y1="14" x2="13.5" y2="8" stroke="#6C3AFA" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="11" y1="14" x2="13.5" y2="20" stroke="#6C3AFA" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="18.5" y1="8" x2="21" y2="14" stroke="#00D4FF" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="18.5" y1="20" x2="21" y2="14" stroke="#00D4FF" strokeWidth="1.2" strokeOpacity="0.5" />
      {/* Wordmark */}
      <text x="32" y="18" fontFamily="'Space Grotesk',sans-serif" fontWeight="700" fontSize="12" fill="#6B7AA1">
        NeuralFlow <tspan fill="#6C3AFA">AI</tspan>
      </text>
    </svg>
  );
}
