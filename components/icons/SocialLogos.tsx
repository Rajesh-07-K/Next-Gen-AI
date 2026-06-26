export function LogoSlack({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Slack" role="img">
      {/* Slack hash mark simplified */}
      <rect x="4" y="10" width="5" height="8" rx="2.5" fill="#4A154B" fillOpacity="0.5" />
      <rect x="4" y="10" width="5" height="8" rx="2.5" fill="#E01E5A" fillOpacity="0.7" />
      <rect x="11" y="4" width="5" height="8" rx="2.5" fill="#36C5F0" fillOpacity="0.7" />
      <rect x="11" y="16" width="5" height="8" rx="2.5" fill="#2EB67D" fillOpacity="0.7" />
      <rect x="18" y="10" width="5" height="8" rx="2.5" fill="#ECB22E" fillOpacity="0.7" />
      <text x="28" y="19" fill="#6B7AA1" fontSize="12" fontFamily="'Space Grotesk',sans-serif" fontWeight="600">Slack</text>
    </svg>
  );
}

export function LogoSalesforce({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Salesforce" role="img">
      <ellipse cx="14" cy="14" rx="10" ry="8" fill="#00A1E0" fillOpacity="0.6" />
      <ellipse cx="14" cy="14" rx="6" ry="5" fill="#00A1E0" fillOpacity="0.3" />
      <circle cx="14" cy="14" r="3" fill="#00A1E0" />
      <text x="28" y="19" fill="#6B7AA1" fontSize="11" fontFamily="'Space Grotesk',sans-serif" fontWeight="600">Salesforce</text>
    </svg>
  );
}

export function LogoNotion({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Notion" role="img">
      <rect x="4" y="4" width="20" height="20" rx="4" fill="#E8EAF6" fillOpacity="0.15" stroke="#6B7AA1" strokeWidth="1.5" />
      <text x="8" y="19" fill="#6B7AA1" fontSize="12" fontFamily="serif" fontWeight="900">N</text>
      <text x="28" y="19" fill="#6B7AA1" fontSize="12" fontFamily="'Space Grotesk',sans-serif" fontWeight="600">Notion</text>
    </svg>
  );
}

export function LogoStripe({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 28" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Stripe" role="img">
      <rect x="4" y="4" width="20" height="20" rx="4" fill="#635BFF" fillOpacity="0.3" />
      <path d="M10 16 C10 13 16 12 16 10 C16 8 12 8 10 10" stroke="#635BFF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 12 C14 15 8 16 8 18 C8 20 12 20 14 18" stroke="#635BFF" strokeWidth="1.5" strokeLinecap="round" />
      <text x="28" y="19" fill="#6B7AA1" fontSize="12" fontFamily="'Space Grotesk',sans-serif" fontWeight="600">Stripe</text>
    </svg>
  );
}
