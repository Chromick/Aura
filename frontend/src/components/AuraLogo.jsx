export default function AuraLogo({ className = '', showTagline = false, size = 'md' }) {
  const sizes = {
    sm: 'h-16',
    md: 'h-24',
    lg: 'h-36',
    xl: 'h-48',
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <img
        src="/aura-logo.png"
        alt="AURA — Luxury Automotive & Apparel"
        className={`${sizes[size] || sizes.md} w-auto object-contain drop-shadow-gold`}
      />
      {showTagline && (
        <p className="aura-tagline mt-3 text-center">
          Est. 2026 • Luxury Automotive & Apparel
        </p>
      )}
    </div>
  );
}
