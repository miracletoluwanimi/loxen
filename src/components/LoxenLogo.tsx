export function LoxenLogo({
  variant = 'primary',
  light = false,
  className = '',
}: {
  variant?: 'primary' | 'compact';
  light?: boolean;
  className?: string;
}) {
  const color = light ? '#FFFFFF' : '#192837';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* LOXEN Geometric Brand Mark */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 256 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect
          x="32"
          y="32"
          width="192"
          height="192"
          rx="44"
          stroke={color}
          strokeWidth="24"
        />
        <path
          d="M84 84 V172 H172"
          stroke={color}
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="96" r="16" fill={color} />
      </svg>

      {variant === 'primary' && (
        <span
          style={{ fontFamily: 'var(--font-heading)' }}
          className={`text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-[#192837]'}`}
        >
          LOXEN
        </span>
      )}
    </div>
  );
}
