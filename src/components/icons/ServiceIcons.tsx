import {
  ShoppingCart,
  Store,
  Wrench,
  Palette,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react"

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: "cart" | "kiosk" | "fabrication" | "branding" | "delivery" | "electrical"
  className?: string
}) {
  const iconMap: Record<typeof name, LucideIcon> = {
    cart: ShoppingCart,
    kiosk: Store,
    fabrication: Wrench,
    branding: Palette,
    delivery: Truck,
    electrical: Zap,
  }

  const Icon = iconMap[name]
  return <Icon className={className} aria-hidden="true" />
}


