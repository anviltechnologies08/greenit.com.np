import type { PartnerId } from '../data/greenItContent';

interface PartnerLogoProps {
  id: PartnerId;
  className?: string;
}

export function PartnerLogo({ id, className = 'h-7 w-auto' }: PartnerLogoProps) {
  switch (id) {
    case 'vmware':
      return (
        <svg viewBox="0 0 154 32" fill="none" className={className} role="img" aria-label="VMware logo">
          <rect x="2" y="6" width="12" height="12" rx="2.5" stroke="#0091DA" strokeWidth="2.4" />
          <rect x="10" y="14" width="12" height="12" rx="2.5" stroke="#607078" strokeWidth="2.4" />
          <text
            x="30"
            y="22"
            fill="#1E293B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="-0.03em"
          >
            vmware
          </text>
        </svg>
      );

    case 'netapp':
      return (
        <svg viewBox="0 0 146 32" fill="none" className={className} role="img" aria-label="NetApp logo">
          <path d="M3 6H27V25H19.5V13.5H10.5V25H3V6Z" fill="#0067C5" />
          <text
            x="35"
            y="22"
            fill="#0F172A"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="18"
            letterSpacing="-0.02em"
          >
            NetApp
          </text>
        </svg>
      );

    case 'microsoft':
      return (
        <svg viewBox="0 0 162 32" fill="none" className={className} role="img" aria-label="Microsoft logo">
          <rect x="2" y="5" width="9.5" height="9.5" fill="#F25022" />
          <rect x="13" y="5" width="9.5" height="9.5" fill="#7FBA00" />
          <rect x="2" y="16" width="9.5" height="9.5" fill="#00A4EF" />
          <rect x="13" y="16" width="9.5" height="9.5" fill="#FFB900" />
          <text
            x="31"
            y="22"
            fill="#334155"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17.5"
            letterSpacing="-0.02em"
          >
            Microsoft
          </text>
        </svg>
      );

    case 'cisco':
      return (
        <svg viewBox="0 0 132 32" fill="none" className={className} role="img" aria-label="Cisco logo">
          <g fill="#049FD9">
            <rect x="2" y="14" width="2.6" height="8" rx="1.3" />
            <rect x="7" y="10" width="2.6" height="12" rx="1.3" />
            <rect x="12" y="5" width="2.6" height="18" rx="1.3" />
            <rect x="17" y="10" width="2.6" height="12" rx="1.3" />
            <rect x="22" y="14" width="2.6" height="8" rx="1.3" />
            <rect x="27" y="10" width="2.6" height="12" rx="1.3" />
            <rect x="32" y="5" width="2.6" height="18" rx="1.3" />
          </g>
          <text
            x="43"
            y="22"
            fill="#0F2940"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="0.06em"
          >
            CISCO
          </text>
        </svg>
      );

    case 'veeam':
      return (
        <svg viewBox="0 0 136 32" fill="none" className={className} role="img" aria-label="Veeam logo">
          <path d="M3 7H9L14.5 21L20 7H26L17.2 26H11.8L3 7Z" fill="#00B336" />
          <text
            x="33"
            y="22"
            fill="#009E30"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="800"
            fontSize="18"
            letterSpacing="0.04em"
          >
            VEEAM
          </text>
        </svg>
      );

    case 'neverfail':
      return (
        <svg viewBox="0 0 154 32" fill="none" className={className} role="img" aria-label="Neverfail logo">
          <path
            d="M15 5L26 9.5V16.8C26 22.1 21.3 25.8 15 27.5C8.7 25.8 4 22.1 4 16.8V9.5L15 5Z"
            stroke="#0284C7"
            strokeWidth="2.3"
            fill="#E0F2FE"
          />
          <path d="M10.5 16.5L13.6 19.6L19.8 13.4" stroke="#0369A1" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="33"
            y="22"
            fill="#0F172A"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="-0.02em"
          >
            neverfail
          </text>
        </svg>
      );

    case 'panologic':
      return (
        <svg viewBox="0 0 162 32" fill="none" className={className} role="img" aria-label="PanoLogic logo">
          <rect x="3" y="6" width="20" height="20" rx="4.5" fill="#057A55" />
          <rect x="8" y="11" width="10" height="10" rx="2" fill="#FFFFFF" />
          <rect x="11" y="14" width="4" height="4" rx="1" fill="#057A55" />
          <text
            x="31"
            y="22"
            fill="#0E1714"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="-0.02em"
          >
            PanoLogic
          </text>
        </svg>
      );

    case 'redhat':
      return (
        <svg viewBox="0 0 144 32" fill="none" className={className} role="img" aria-label="Red Hat logo">
          <ellipse cx="15" cy="20.5" rx="12.5" ry="4.5" fill="#EE0000" />
          <path d="M7.5 18.5C8.5 11.5 11.5 8 15 8C18.5 8 21.5 11.5 22.5 18.5H7.5Z" fill="#CC0000" />
          <path d="M9.5 15.5C12.5 16.8 17.5 16.8 20.5 15.5" stroke="#1E293B" strokeWidth="2" />
          <text
            x="34"
            y="22"
            fill="#1E293B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17.5"
            letterSpacing="-0.02em"
          >
            Red Hat
          </text>
        </svg>
      );

    case 'trendmicro':
      return (
        <svg viewBox="0 0 176 32" fill="none" className={className} role="img" aria-label="Trend Micro logo">
          <circle cx="15" cy="16" r="10.5" fill="#D71920" />
          <path d="M10 13.5C11.8 11.2 17.6 10.8 19.6 13.5C21.2 15.7 19.2 19.4 15.5 20.4C12.5 21.2 10.2 19.2 11.4 16.8C12.4 14.9 15.6 14.8 16.8 16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <text
            x="32"
            y="21.5"
            fill="#1E293B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="16.5"
            letterSpacing="-0.01em"
          >
            Trend Micro
          </text>
        </svg>
      );

    case 'symantec':
      return (
        <svg viewBox="0 0 162 32" fill="none" className={className} role="img" aria-label="Symantec logo">
          <circle cx="15" cy="16" r="10" stroke="#FDBB30" strokeWidth="3.2" />
          <path d="M11 16L14.2 19.2L22 10.5" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text
            x="33"
            y="22"
            fill="#1E293B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="17"
            letterSpacing="-0.02em"
          >
            Symantec
          </text>
        </svg>
      );

    case 'bitdefender':
      return (
        <svg viewBox="0 0 172 32" fill="none" className={className} role="img" aria-label="BitDefender logo">
          <path d="M4 6H18.5C22.2 6 24.5 8 24.5 11C24.5 13 23.2 14.5 21.2 15.2C23.8 15.8 25.5 17.6 25.5 20.3C25.5 23.8 22.8 26 18.6 26H4V6Z" fill="#ED1C24" />
          <path d="M9.5 10.5H16.8C18.4 10.5 19.4 11.2 19.4 12.4C19.4 13.5 18.4 14.2 16.8 14.2H9.5V10.5ZM9.5 17.6H17.4C19.2 17.6 20.2 18.4 20.2 19.8C20.2 21.2 19.2 21.8 17.4 21.8H9.5V17.6Z" fill="#FFFFFF" />
          <text
            x="33"
            y="22"
            fill="#1E293B"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="16.5"
            letterSpacing="-0.02em"
          >
            BitDefender
          </text>
        </svg>
      );

    case 'globalscape':
      return (
        <svg viewBox="0 0 172 32" fill="none" className={className} role="img" aria-label="GlobalScape logo">
          <circle cx="15" cy="16" r="10" stroke="#0E7490" strokeWidth="2.2" />
          <ellipse cx="15" cy="16" rx="4.5" ry="10" stroke="#0E7490" strokeWidth="1.8" />
          <line x1="5.5" y1="16" x2="24.5" y2="16" stroke="#0E7490" strokeWidth="1.8" />
          <text
            x="32"
            y="21.5"
            fill="#0F172A"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
            fontSize="16.5"
            letterSpacing="-0.02em"
          >
            GlobalScape
          </text>
        </svg>
      );
  }
}
