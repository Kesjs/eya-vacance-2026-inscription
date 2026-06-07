"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Trophy, Users, Calendar, Star, Heart, Sparkles } from "lucide-react";

export default function APropos() {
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

        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-permanent-marker text-foreground tracking-tighter leading-[0.9] drop-shadow-lg">
              À propos d'EYA Vacances
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez l'histoire et la mission de notre événement
            </p>
          </div>

          <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8 space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Heart className="w-6 h-6 text-accent" />
                Notre Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                EYA Vacances est un événement culturel et artistique qui vise à promouvoir le talent des jeunes 
                à travers diverses catégories artistiques. Notre mission est de créer un espace d'expression, 
                de découverte et de célébration des talents locaux.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-accent" />
                Notre Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Nous aspirons à devenir la plateforme de référence pour la découverte et la promotion 
                des talents artistiques au Bénin et dans la sous-région. Chaque édition est une opportunité 
                de révéler des étoiles montantes et de les accompagner dans leur parcours artistique.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Trophy className="w-6 h-6 text-accent" />
                L'Événement
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                La 4ème édition d'EYA Vacances 2026 s'annonce exceptionnelle avec un prix de 
                <span className="text-accent font-semibold"> 5.000.000 FCFA</span> à gagner. 
                Les candidats pourront s'inscrire dans cinq catégories : Interprétation, Humour, 
                Chorégraphie, Slam et Battle Rap.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-xl p-6 text-center hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <Users className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Communauté</h3>
              <p className="text-sm text-muted-foreground">
                Des centaines de talents réunis pour une expérience unique
              </p>
            </div>

            <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-xl p-6 text-center hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <Calendar className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Édition 2026</h3>
              <p className="text-sm text-muted-foreground">
                Du 3 Juin au 15 Juillet 2026
              </p>
            </div>

            <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-xl p-6 text-center hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <Star className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Excellence</h3>
              <p className="text-sm text-muted-foreground">
                Un jury de professionnels pour évaluer les talents
              </p>
            </div>
          </div>

          <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 text-center">Le Lieu</h2>
            <div className="space-y-2 text-center">
              <p className="text-muted-foreground">
                Centre communautaire EYA AKPAKPA
              </p>
              <p className="text-muted-foreground">
                Place Québec en face du stade René Pleven
              </p>
              <p className="text-muted-foreground">
                Cotonou, Bénin
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
