import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-muted/30 bg-muted/10">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Informations légales */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">
                Légal
              </h3>
              <div className="space-y-2">
                <Link
                  href="/mentions-legales"
                  className="block text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Mentions légales
                </Link>
                <Link
                  href="/politique-confidentialite"
                  className="block text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Politique de confidentialité
                </Link>
                <Link
                  href="/cgu"
                  className="block text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  Conditions d'utilisation
                </Link>
              </div>
            </div>

            {/* Coordonnées */}
            <div className="space-y-3">
              <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider">
                Contact
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Centre communautaire EYA AKPAKPA</p>
                <p>Place Québec, Cotonou</p>
                <a
                  href="https://wa.me/2290158912988"
                  className="text-accent hover:text-accent-hover transition-colors"
                >
                  (+229) 01 58 91 29 88
                </a>
              </div>
            </div>

            {/* Admin discret */}
            <div className="flex items-end justify-end">
              <Link href="/admin">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs text-muted-foreground border-muted hover:text-foreground hover:border-accent hover:bg-accent/10 transition-all duration-300"
                >
                  Connexion
                </Button>
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-muted/30 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} EYA Vacances. Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
