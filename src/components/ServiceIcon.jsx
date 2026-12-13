import {
  Brush,
  Bug,
  Building2,
  Droplets,
  Grid,
  Hammer,
  Laptop,
  Layers,
  PaintRoller,
  Printer,
  Recycle,
  Snowflake,
  Sofa,
  Sparkles,
  Tv,
  Umbrella,
  UtensilsCrossed,
  Wrench,
  Zap,
} from 'lucide-react'

const ICON_MAP = {
  Zap,
  Droplets,
  Snowflake,
  PaintRoller,
  Printer,
  Hammer,
  Bug,
  Sofa,
  UtensilsCrossed,
  Layers,
  Umbrella,
  Sparkles,
  Building2,
  Grid,
  SprayCan: Sparkles,
  Brush,
  Recycle,
  Tv,
  Laptop,
}

export default function ServiceIcon({ name, className = 'h-5 w-5', color }) {
  const Icon = ICON_MAP[name] || Wrench
  return (
    <Icon
      className={className}
      strokeWidth={2}
      style={color ? { color } : undefined}
      aria-hidden="true"
    />
  )
}
