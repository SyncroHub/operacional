/** Ilustração de nós conectados (hub de sincronização) usada na tela de login. */
export default function NodesIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="140" cy="140" r="120" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <circle cx="140" cy="140" r="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <circle cx="140" cy="140" r="60" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
      <line x1="140" y1="140" x2="60" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="220" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="220" y2="200" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="60" y2="200" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="140" y2="30" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="140" y2="250" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="30" y2="140" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="140" y1="140" x2="250" y2="140" stroke="rgba(255,255,255,0.20)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="60" cy="60" r="18" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <circle cx="220" cy="60" r="18" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <circle cx="220" cy="200" r="18" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <circle cx="60" cy="200" r="18" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
      <circle cx="140" cy="30" r="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      <circle cx="140" cy="250" r="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      <circle cx="30" cy="140" r="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      <circle cx="250" cy="140" r="12" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="5" fill="#fff" opacity="0.8" />
      <circle cx="220" cy="60" r="5" fill="#2dbf7e" opacity="0.9" />
      <circle cx="220" cy="200" r="5" fill="#fff" opacity="0.8" />
      <circle cx="60" cy="200" r="5" fill="#2dbf7e" opacity="0.9" />
      <circle cx="140" cy="140" r="36" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
      <circle cx="140" cy="140" r="24" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
      <path d="M130 133 A12 12 0 0 1 150 133" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <polyline points="148,128 150,133 145,134" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M150 147 A12 12 0 0 1 130 147" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <polyline points="132,152 130,147 135,146" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="140" cy="140" r="42" stroke="rgba(255,255,255,0.15)" strokeWidth="1">
        <animate attributeName="r" values="42;56;42" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.15;0;0.15" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
