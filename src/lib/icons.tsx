import {
  Code2, Building2, Handshake, Megaphone, Layers, Cloud, Plane, Gift, Users, BedDouble, CalendarCheck,
  Utensils, GraduationCap, HeartPulse, Factory, Rocket, Gem, Headset, BarChart3, Target, ShieldCheck,
  Search, Map, FileText, Calendar, Star, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  code: Code2, building: Building2, handshake: Handshake, megaphone: Megaphone, layers: Layers, cloud: Cloud,
  plane: Plane, gift: Gift, users: Users, bed: BedDouble, calendar: CalendarCheck, utensils: Utensils,
  graduation: GraduationCap, heart: HeartPulse, factory: Factory, rocket: Rocket, diamond: Gem,
  headset: Headset, chart: BarChart3, target: Target, shield: ShieldCheck, search: Search, map: Map,
  file: FileText, "calendar-days": Calendar, star: Star,
};
export function Icon({ name, size = 24, className, strokeWidth = 1.7 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  const C = map[name] ?? Layers;
  return <C size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
