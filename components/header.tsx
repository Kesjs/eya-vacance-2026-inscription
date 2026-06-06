import Image from "next/image";

export function Header() {
  return (
    <header className="border-b border-muted py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative h-12 w-12">
              <Image
                src="/logo-eya.png"
                alt="EYA Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Eya Vacances 2026
              </h1>
              <p className="text-sm text-muted-foreground">4ème Édition</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
