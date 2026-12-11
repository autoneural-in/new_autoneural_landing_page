import {
  BarChart3,
  Bot,
  Boxes,
  BrainCircuit,
  CheckSquare,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  Bot,
  Workflow,
  Cpu,
  Layers,
  BarChart3,
  BrainCircuit,
  Boxes,
  Code2,
  Globe,
  Smartphone,
  Users,
  Database,
  Cloud,
  TrendingUp,
  Share2,
  Search,
  Target,
  Truck,
  Compass,
  ShieldCheck,
  CheckSquare,
};

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  const IconComponent = ICON_MAP[name] ?? Cpu;
  return <IconComponent className={className} aria-hidden="true" />;
}
