interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 16, className = '' }: IconProps) {
  const style = { width: size, height: size, flexShrink: 0 };

  switch (name) {
    case 'calendar':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="3" width="12" height="11" rx="2" />
          <path d="M5 1v3M11 1v3M2 7h12" />
        </svg>
      );
    case 'search':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" />
        </svg>
      );
    case 'filter':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 4h12M4 8h8M6 12h4" />
        </svg>
      );
    case 'tag':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 3a1 1 0 011-1h4.586a1 1 0 01.707.293l5.414 5.414a1 1 0 010 1.414l-4.586 4.586a1 1 0 01-1.414 0L2.293 8.293A1 1 0 012 7.586V3z" />
          <circle cx="5" cy="5" r="1" fill="currentColor" />
        </svg>
      );
    case 'list':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 4h10M3 8h10M3 12h10" />
        </svg>
      );
    case 'board':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="2" width="4" height="12" rx="1" />
          <rect x="8" y="2" width="4" height="8" rx="1" />
          <rect x="8" y="12" width="4" height="2" rx="1" />
        </svg>
      );
    case 'flag':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 2v12M3 2h8l-2 3 2 3H3" />
        </svg>
      );
    case 'paperclip':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 7l-5 5a3 3 0 01-4.243-4.243l6-6a2 2 0 012.828 2.828l-5.5 5.5a1 1 0 01-1.414-1.414L9.5 4.5" />
        </svg>
      );
    case 'plus':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 3v10M3 8h10" />
        </svg>
      );
    case 'edit':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M11 2l3 3-8 8H3v-3l8-8z" />
        </svg>
      );
    case 'trash':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 4h10M6 4V3a1 1 0 011-1h2a1 1 0 011 1v1M4 4l1 9a1 1 0 001 1h4a1 1 0 001-1l1-9" />
        </svg>
      );
    case 'more':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="currentColor">
          <circle cx="4" cy="8" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="12" cy="8" r="1.5" />
        </svg>
      );
    case 'star':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="currentColor" stroke="none">
          <path d="M8 1l2.245 4.549 5.02.73-3.633 3.54.858 5.001L8 12.347 3.51 14.82l.858-5.002L.735 6.28l5.02-.73L8 1z" />
        </svg>
      );
    case 'star-outline':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M8 1l2.245 4.549 5.02.73-3.633 3.54.858 5.001L8 12.347 3.51 14.82l.858-5.002L.735 6.28l5.02-.73L8 1z" />
        </svg>
      );
    case 'chevron-right':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 3l5 5-5 5" />
        </svg>
      );
    case 'close':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      );
    case 'check':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 8l3.5 3.5L13 4" />
        </svg>
      );
    case 'logout':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2H4a2 2 0 00-2 2v8a2 2 0 002 2h2M10 12l4-4-4-4M14 8H6" />
        </svg>
      );
    case 'settings':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="8" cy="8" r="2.5" />
          <path d="M13.5 8a5.5 5.5 0 01-.08.87l1.52 1.2a.36.36 0 01.09.46l-1.44 2.5a.36.36 0 01-.44.16l-1.8-.72a5.4 5.4 0 01-1.5.87l-.27 1.9a.36.36 0 01-.36.3H7.28a.36.36 0 01-.36-.3l-.27-1.9a5.4 5.4 0 01-1.5-.87l-1.8.72a.36.36 0 01-.44-.16l-1.44-2.5a.36.36 0 01.09-.46l1.52-1.2A5.5 5.5 0 012.5 8c0-.3.03-.59.08-.87L1.06 5.93a.36.36 0 01-.09-.46l1.44-2.5a.36.36 0 01.44-.16l1.8.72a5.4 5.4 0 011.5-.87l.27-1.9A.36.36 0 016.78.46h1.44c.18 0 .33.13.36.3l.27 1.9a5.4 5.4 0 011.5.87l1.8-.72a.36.36 0 01.44.16l1.44 2.5a.36.36 0 01-.09.46l-1.52 1.2c.05.28.08.57.08.87z" />
        </svg>
      );
    case 'folder':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 4a1 1 0 011-1h3.586a1 1 0 01.707.293L8.5 4.5H13a1 1 0 011 1V12a1 1 0 01-1 1H3a1 1 0 01-1-1V4z" />
        </svg>
      );
    case 'download':
      return (
        <svg style={style} className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 2v8M4 7l4 4 4-4M3 13h10" />
        </svg>
      );
    default:
      return <span style={{ width: size, height: size, display: 'inline-block' }} />;
  }
}
