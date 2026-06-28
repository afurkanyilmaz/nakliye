import {
  Home,
  Building2,
  Warehouse,
  Truck,
  Shield,
  Gem,
  Lock,
  Landmark,
  Globe2,
  MoveUp,
  Music2,
  Sofa,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/lib/services";

const map: Record<ServiceIcon, LucideIcon> = {
  home: Home,
  building2: Building2,
  warehouse: Warehouse,
  truck: Truck,
  shield: Shield,
  gem: Gem,
  lock: Lock,
  landmark: Landmark,
  globe2: Globe2,
  moveUp: MoveUp,
  music2: Music2,
  sofa: Sofa,
};

export default function ServiceIconView({
  icon,
  className,
  strokeWidth = 2.2,
}: {
  icon: ServiceIcon;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = map[icon];
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
