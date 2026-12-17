"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, MapPin, Package, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/cuenta/pedidos", label: "Mis pedidos", Icon: Package },
  { href: "/cuenta/direcciones", label: "Direcciones", Icon: MapPin },
  { href: "/cuenta/favoritos", label: "Favoritos", Icon: Heart },
  { href: "/cuenta/datos", label: "Mis datos", Icon: User },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Mi cuenta" className="flex gap-2 overflow-x-auto lg:flex-col">
      {items.map(({ href, label, Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn("flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors", active ? "bg-primary text-primary-foreground" : "hover:bg-secondary")}
          >
            <Icon className="size-4" aria-hidden /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
