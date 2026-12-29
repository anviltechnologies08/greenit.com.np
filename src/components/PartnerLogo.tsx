import {
  siBitdefender,
  siCisco,
  siCitrix,
  siDell,
  siFortinet,
  siJunipernetworks,
  siLenovo,
  siNutanix,
  siPaloaltonetworks,
  siProxmox,
  siRedhat,
  siSupermicro,
  siSynology,
  siTrendmicro,
  siUbiquiti,
  siVeeam,
  siVeritas,
  type SimpleIcon,
} from 'simple-icons';
import type { PartnerId } from '../data/greenItContent';

interface PartnerLogoProps {
  id: PartnerId;
  className?: string;
}

interface WordmarkConfig {
  type: 'wordmark';
  icon: SimpleIcon;
  viewBox: string;
  colorOverride?: string;
}

interface LockupConfig {
  type: 'lockup';
  icon: SimpleIcon;
  label: string;
  colorOverride?: string;
}

type LogoSpec = WordmarkConfig | LockupConfig;

const LOGO_MAP: Record<Exclude<PartnerId, 'microsoft'>, LogoSpec> = {
  // Full official brand wordmarks from simple-icons (tightly cropped viewBox so they fill full logo height crisply)
  cisco: {
    type: 'wordmark',
    icon: siCisco,
    viewBox: '0 4.5 24 15',
  },
  veeam: {
    type: 'wordmark',
    icon: siVeeam,
    viewBox: '0 8.5 24 7',
  },
  lenovo: {
    type: 'wordmark',
    icon: siLenovo,
    viewBox: '0 7.5 24 9',
  },
  supermicro: {
    type: 'wordmark',
    icon: siSupermicro,
    viewBox: '0 5.5 24 13',
  },
  veritas: {
    type: 'wordmark',
    icon: siVeritas,
    viewBox: '0 8.2 24 7.6',
  },
  synology: {
    type: 'wordmark',
    icon: siSynology,
    viewBox: '0 8.2 24 7.6',
    colorOverride: '#243447',
  },
  juniper: {
    type: 'wordmark',
    icon: siJunipernetworks,
    viewBox: '0 7.5 24 9',
  },

  // Official brand symbol marks from simple-icons paired with crisp brand wordmark
  dell: {
    type: 'lockup',
    icon: siDell,
    label: 'Dell Technologies',
  },
  nutanix: {
    type: 'lockup',
    icon: siNutanix,
    label: 'Nutanix',
  },
  proxmox: {
    type: 'lockup',
    icon: siProxmox,
    label: 'Proxmox',
  },
  citrix: {
    type: 'lockup',
    icon: siCitrix,
    label: 'Citrix',
  },
  fortinet: {
    type: 'lockup',
    icon: siFortinet,
    label: 'Fortinet',
  },
  ubiquiti: {
    type: 'lockup',
    icon: siUbiquiti,
    label: 'Ubiquiti',
  },
  paloalto: {
    type: 'lockup',
    icon: siPaloaltonetworks,
    label: 'Palo Alto Networks',
  },
  trendmicro: {
    type: 'lockup',
    icon: siTrendmicro,
    label: 'Trend Micro',
  },
  bitdefender: {
    type: 'lockup',
    icon: siBitdefender,
    label: 'Bitdefender',
  },
  redhat: {
    type: 'lockup',
    icon: siRedhat,
    label: 'Red Hat',
  },
};

export function PartnerLogo({ id, className = 'h-7' }: PartnerLogoProps) {
  if (id === 'microsoft') {
    return (
      <div
        className={`inline-flex items-center gap-2.5 ${className}`}
        role="img"
        aria-label="Microsoft logo"
      >
        <svg viewBox="0 0 21 21" className="h-[22px] w-[22px] shrink-0" aria-hidden="true">
          <rect x="0" y="0" width="9.8" height="9.8" fill="#F25022" />
          <rect x="11.2" y="0" width="9.8" height="9.8" fill="#7FBA00" />
          <rect x="0" y="11.2" width="9.8" height="9.8" fill="#00A4EF" />
          <rect x="11.2" y="11.2" width="9.8" height="9.8" fill="#FFB900" />
        </svg>
        <span className="font-display text-[15px] font-bold tracking-tight text-[#2F3A44] whitespace-nowrap">
          Microsoft
        </span>
      </div>
    );
  }

  const spec = LOGO_MAP[id];
  const fill = spec.colorOverride ?? `#${spec.icon.hex}`;

  if (spec.type === 'wordmark') {
    return (
      <div
        className={`inline-flex items-center ${className}`}
        role="img"
        aria-label={`${spec.icon.title} logo`}
      >
        <svg
          viewBox={spec.viewBox}
          className="h-full w-auto max-w-[148px]"
          fill={fill}
          aria-hidden="true"
        >
          <path d={spec.icon.path} />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label={`${spec.label} logo`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[22px] w-[22px] shrink-0"
        fill={fill}
        aria-hidden="true"
      >
        <path d={spec.icon.path} />
      </svg>
      <span className="font-display text-[15px] font-bold tracking-tight text-[#1A2521] whitespace-nowrap">
        {spec.label}
      </span>
    </div>
  );
}
