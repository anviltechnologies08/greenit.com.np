import {
  Activity,
  Building2,
  Compass,
  Cpu,
  Database,
  Factory,
  FileBarChart2,
  GraduationCap,
  HardDrive,
  HeartPulse,
  KeyRound,
  Landmark,
  MailCheck,
  Monitor,
  Radio,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import type {
  ClientSectorIconName,
  ServiceIconName,
  SolutionIconName,
} from '../data/greenItContent';

export function SolutionIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: SolutionIconName;
  className?: string;
}) {
  switch (name) {
    case 'server':
      return <Server className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={className} aria-hidden="true" />;
    case 'hardDrive':
      return <HardDrive className={className} aria-hidden="true" />;
    case 'mail':
      return <MailCheck className={className} aria-hidden="true" />;
    case 'mailShield':
      return <ShieldAlert className={className} aria-hidden="true" />;
    case 'keyRound':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
  }
}

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'fileBar':
      return <FileBarChart2 className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
  }
}

export function ClientSectorIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ClientSectorIconName;
  className?: string;
}) {
  switch (name) {
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'zap':
      return <Zap className={className} aria-hidden="true" />;
    case 'factory':
      return <Factory className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'heartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'radio':
      return <Radio className={className} aria-hidden="true" />;
  }
}
