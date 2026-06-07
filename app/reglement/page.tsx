"use client";

import { Header } from "@/components/header";
import { FileText, AlertCircle, CheckCircle, XCircle, Calendar, Users, Trophy } from "lucide-react";

export default function Reglement() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-8 relative overflow-hidden">
        {/* Background image */}
        <div 
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: 'url(https://dynamic-media-cdn.tripadvisor.com/media/photo-o/26/d6/0e/06/caption.jpg?w=1000&h=-1&s=1)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 -z-10" />
        
        {/* Background gradient */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-permanent-marker text-foreground tracking-tighter leading-[0.9] drop-shadow-lg">
              Règlement
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Règlement officiel d'EYA Vacances 2026 - 4ème Édition
            </p>
          </div>

          <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8 space-y-8">
            {/* Article 1 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" />
                Article 1 - Organisation
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                EYA Vacances est un concours de talents organisé par le Centre communautaire EYA AKPAKPA. 
                La 4ème édition se déroulera du 3 Juin au 15 Juillet 2026 au Centre communautaire EYA AKPAKPA, 
                Place Québec en face du stade René Pleven à Cotonou.
              </p>
            </div>

            {/* Article 2 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <Users className="w-6 h-6 text-accent" />
                Article 2 - Participants
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Le concours est ouvert à toute personne âgée de 18 ans et plus. Chaque participant peut s'inscrire 
                dans une seule catégorie parmi les suivantes : Interprétation, Humour, Chorégraphie, Slam ou Battle Rap.
              </p>
            </div>

            {/* Article 3 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <Calendar className="w-6 h-6 text-accent" />
                Article 3 - Inscriptions
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Les inscriptions sont ouvertes du 3 Juin 2026 et se clôturent impérativement le 15 Juillet 2026 à 23h59. 
                Tout dossier incomplet ou envoyé après cette date ne sera pas pris en compte. L'inscription se fait 
                exclusivement via le formulaire en ligne sur le site officiel.
              </p>
            </div>

            {/* Article 4 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-accent" />
                Article 4 - Dossier d'inscription
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Le dossier d'inscription doit comprendre :
              </p>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>Nom et prénoms du candidat</li>
                <li>Numéro WhatsApp valide</li>
                <li>Photo récente du candidat</li>
                <li>Catégorie choisie</li>
              </ul>
            </div>

            {/* Article 5 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <Trophy className="w-6 h-6 text-accent" />
                Article 5 - Prix
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Le prix total à gagner est de <span className="text-accent font-semibold">5.000.000 FCFA</span>. 
                Le montant sera réparti entre les gagnants selon les décisions du jury. Les prix seront remis 
                lors de la cérémonie de clôture.
              </p>
            </div>

            {/* Article 6 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-accent" />
                Article 6 - Sélection et Jury
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Un jury de professionnels du domaine artistique sélectionnera les participants et désignera les gagnants. 
                Les décisions du jury sont souveraines et sans appel. Les critères de sélection incluent la créativité, 
                la technique, la scène et l'originalité.
              </p>
            </div>

            {/* Article 7 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <XCircle className="w-6 h-6 text-accent" />
                Article 7 - Disqualifications
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Seront disqualifiés tout participant :
              </p>
              <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                <li>Fournissant des informations fausses ou incomplètes</li>
                <li>Ne respectant pas les délais d'inscription</li>
                <li>Comportant de manière inappropriée durant le concours</li>
                <li>Utilisant du contenu protégé par des droits d'auteur sans autorisation</li>
              </ul>
            </div>

            {/* Article 8 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" />
                Article 8 - Droits d'image
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Par leur participation, les candidats autorisent l'organisation à utiliser leur image et leur prestation 
                à des fins promotionnelles, sur tous supports et dans le monde entier, sans contrepartie financière.
              </p>
            </div>

            {/* Article 9 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <AlertCircle className="w-6 h-6 text-accent" />
                Article 9 - Modifications
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                L'organisation se réserve le droit de modifier le présent règlement si nécessaire. Les participants seront 
                informés de tout changement via le site officiel et les canaux de communication de l'événement.
              </p>
            </div>

            {/* Article 10 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-3">
                <FileText className="w-6 h-6 text-accent" />
                Article 10 - Acceptation
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Le fait de s'inscrire au concours vaut acceptation pleine et entière du présent règlement. Tout litige 
                sera soumis aux juridictions compétentes du Bénin.
              </p>
            </div>
          </div>

          <div className="bg-accent/10 border border-accent/30 rounded-2xl p-6 text-center">
            <p className="text-foreground font-semibold">
              Pour toute question concernant le règlement, contactez-nous :
            </p>
            <a
              href="tel:+2290158912988"
              className="text-accent hover:text-accent-hover transition-colors font-semibold mt-2 inline-block"
            >
              (+229) 01 58 91 29 88
            </a>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="border-t border-muted py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            <nav className="flex justify-center gap-8 text-sm text-muted-foreground pt-6 border-t border-muted">
              <a href="/" className="hover:text-foreground transition-colors">
                Accueil
              </a>
              <a href="/a-propos" className="hover:text-foreground transition-colors">
                À propos
              </a>
              <a href="/contact" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
