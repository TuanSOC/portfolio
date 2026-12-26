interface CalloutPinProps {
  label: string;
  sublabel?: string;
  align: 'left' | 'right';
  dark?: boolean;
  className?: string;
}

export function CalloutPin({
  label,
  sublabel,
  align,
  dark = false,
  className = '',
}: CalloutPinProps) {
  const strokeColor = dark ? 'rgba(245, 246, 248, 0.45)' : 'rgba(16, 18, 22, 0.35)';
  const dotColor = dark ? '#78a9ff' : '#0f62fe';
  const textColor = dark ? 'text-[#f5f6f8]' : 'text-[#101216]';
  const mutedColor = dark ? 'text-[#9fa7b8]' : 'text-[#4b5262]';

  return (
    <div
      className={`pointer-events-none select-none flex items-start gap-2.5 ${
        align === 'left' ? 'flex-row' : 'flex-row-reverse'
      } ${className}`}
    >
      <div className={align === 'left' ? 'text-left' : 'text-right'}>
        <p
          className={`text-[14px] md:text-[15px] font-semibold tracking-tight leading-tight whitespace-nowrap ${textColor}`}
        >
          {label}
        </p>
        {sublabel && (
          <p className={`mt-0.5 font-mono text-[10px] tracking-[0.12em] uppercase ${mutedColor}`}>
            {sublabel}
          </p>
        )}
      </div>

      <svg
        width="86"
        height="32"
        viewBox="0 0 86 32"
        fill="none"
        className={`mt-1.5 shrink-0 ${align === 'right' ? '-scale-x-100' : ''}`}
        aria-hidden="true"
      >
        <path d="M0 4 H52 L80 26" stroke={strokeColor} strokeWidth="1.2" />
        <circle cx="80" cy="26" r="3.2" fill={dotColor} />
        <circle cx="80" cy="26" r="6.5" stroke={dotColor} strokeOpacity="0.45" strokeWidth="1" />
      </svg>
    </div>
  );
}
