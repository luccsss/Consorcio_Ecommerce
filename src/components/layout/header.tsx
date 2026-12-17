"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { CurrencyToggle } from "./currency-toggle";
import { MegaMenu } from "./mega-menu";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <MobileNav />
        <Link href="/" aria-label="Consorcio Imperio Perú — inicio" className="shrink-0">
          <Image
            src="/logo.png"
            alt="Consorcio Imperio Perú S.A.C."
            width={1848}
            height={740}
            priority
            className="h-11 w-auto sm:h-14"
          />
        </Link>

        <form
          role="search"
          action="/buscar"
          className="relative mx-2 hidden max-w-xl flex-1 md:block"
        >
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input
            name="q"
            type="search"
            placeholder="Buscar libros, tecnología, publicidad…"
            aria-label="Buscar productos"
            className="h-10 rounded-full bg-secondary pl-9"
          />
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <CurrencyToggle />
          </div>
          <Link href="/cuenta/favoritos" aria-label="Favoritos" className="hidden size-10 place-items-center rounded-full hover:bg-secondary sm:grid">
            <Heart className="size-5" />
          </Link>
          <Link href="/cuenta" aria-label="Mi cuenta" className="grid size-10 place-items-center rounded-full hover:bg-secondary">
            <User className="size-5" />
          </Link>
          <CartDrawer />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-2 md:hidden">
        <form role="search" action="/buscar" className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input name="q" type="search" placeholder="Buscar productos…" aria-label="Buscar productos" className="h-10 rounded-full bg-secondary pl-9" />
        </form>
      </div>

      <div className="mx-auto hidden max-w-7xl px-4 lg:block">
        <MegaMenu />
      </div>
    </header>
  );
}
