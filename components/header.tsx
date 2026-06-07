"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-muted/30 py-2">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Mobile toggle button - left */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo - centered on mobile, left on desktop */}
          <Link href="/" className="flex items-center gap-4 md:gap-0">
            <div className="relative h-[54px] w-[75px]">
              <Image
                src="/logo-eya.png"
                alt="EYA Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
              style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
            >
              Accueil
            </Link>
            <Link
              href="/a-propos"
              className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
              style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
            >
              À propos
            </Link>
            <Link
              href="/galerie"
              className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
              style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
            >
              Galerie
            </Link>
            <Link
              href="/contact"
              className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
              style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
            >
              Contact
            </Link>
          </nav>

          {/* Règlement button - always on right */}
          <div className="flex items-center gap-4">
            <Link href="/reglement">
              <Button
                variant="outline"
                size="sm"
                className="border-accent/50 text-accent hover:bg-accent hover:text-background transition-all duration-300"
              >
                Règlement
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-muted/30 pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
                style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link
                href="/a-propos"
                className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
                style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                À propos
              </Link>
              <Link
                href="/galerie"
                className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
                style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Galerie
              </Link>
              <Link
                href="/contact"
                className="text-[14px] font-medium text-foreground hover:text-accent transition-colors uppercase"
                style={{ fontFamily: "Avenir, system-ui, sans-serif" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
