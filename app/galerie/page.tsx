"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Heart, Eye, Calendar, Trophy, ArrowRight } from "lucide-react";

const galleryItems = [
  {
    id: 1,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh-nC0p8L1ilQgRKiDUxVt_mKceTcUmMoI-gxjGRXx_VH8Sb-7SzlzJL8&s=10",
    title: "EYA Career Days 2026",
    description: "Retours et meilleurs moments des industries créatives | TikTok",
    category: "Career Days",
    size: "square",
    year: "2026"
  },
  {
    id: 2,
    image: "https://scontent.fcoo1-1.fna.fbcdn.net/v/t39.30808-6/486181774_674493295260442_2345764748636423438_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1366&ctp=s2048x1366&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeE4SN-SSP7fKH5hoa7Od-WDuvcgvVp5nau69yC9Wnmdq5X4YI72CJWurMfKqwFom_FZN-f7rjNyQWAJgmu1zb9v&_nc_ohc=xJg5K0cgD9kQ7kNvwHAHglp&_nc_oc=AdpS383yzjIFVxx3_ZSO3vqQLgoowq4LnGx8ZA3SZlJ1cNnclSBvA9967Ze2Sfv_ZHo&_nc_zt=23&_nc_ht=scontent.fcoo1-1.fna&_nc_gid=vlzf_NkSwkwRx32ueTgk3w&_nc_ss=7b2a8&oh=00_Af_xS1er79GAAf7KGXf3BJpGtL5yyCuT1O4Ncbo5KAfb_A&oe=6A2B41D3",
    title: "EYA Studio",
    description: "Votre espace musical par excellence ! Adoptez notre studio, conçu pour donner vie à vos projets artistiques.",
    category: "Studio",
    size: "square",
    year: "2026"
  },
  {
    id: 3,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNbab4mZu1CQO2RKLWnYj8W6vdbZkGP4cDHQ0BA6TDielY3ZC7j4jxSoo&s=10",
    title: "EYA Hockey League",
    description: "Retour en images sur cette journée mémorable du 17 mai 2025, où passion, concentration et esprit d'équipe ont rythmé chaque instant de la finale de la EYA Hockey League.",
    category: "Hockey",
    size: "large",
    year: "2025"
  },
  {
    id: 4,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4djgFjAXdIeqatkAbJwJg-5TqtLjmle1DQr1ieuMRksWMRV7HrjthGMrl&s=10",
    title: "EYA Basket",
    description: "La distribution des dons offerts par le Centre Communautaire EYA aux jeunes joueurs de basket ce samedi 05 mai 2024",
    category: "Basket",
    size: "square",
    year: "2024"
  },
];

export default function Galerie() {
  const [showEyaQuizText, setShowEyaQuizText] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});

  const toggleItemExpansion = (id: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "large":
        return "md:col-span-2 md:row-span-2 col-span-1 row-span-2";
      case "tall":
        return "row-span-2";
      case "wide":
        return "md:col-span-2 col-span-1";
      case "square":
      default:
        return "col-span-1 row-span-1";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 p-8 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-permanent-marker text-foreground tracking-tighter leading-[0.9] drop-shadow-lg">
              Galerie
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Moments inoubliables des éditions précédentes
            </p>
          </div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[250px]">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className={`relative group overflow-hidden rounded-2xl cursor-pointer ${getSizeClasses(item.size)}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay - Always visible on mobile, on hover on desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content - Always visible on mobile, on hover on desktop */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-wider">
                      <span className="px-2 py-1 bg-accent/20 rounded-full">{item.category}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground md:line-clamp-2">{item.description}</p>
                    <button
                      onClick={() => toggleItemExpansion(item.id)}
                      className="text-accent hover:text-accent/80 font-semibold text-sm flex items-center gap-1 transition-colors"
                    >
                      {expandedItems[item.id] ? "Voir moins" : "Voir plus"}
                      <ArrowRight className={`w-4 h-4 transition-transform ${expandedItems[item.id] ? "rotate-90" : ""}`} />
                    </button>
                  </div>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
            ))}
          </div>

          {/* EYA QUIZZ Section */}
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/30 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl -z-10" />

            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqS0xF4_JUxHgxHi5rHF8Zr5eCcpJWed5ViFDOzEFzag&s=10"
                  alt="EYA QUIZZ"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="w-full md:w-2/3 space-y-3">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-accent" />
                  EYA QUIZZ
                </h3>
                <div className="text-muted-foreground">
                  <p className={showEyaQuizText ? "" : "line-clamp-2"}>
                    L'équipe de Cotonou a été couronnée à domicile lors de la première édition du concours de génies en herbe EYA QUIZZ, ce samedi 22 juin 2024.
                  </p>
                  <button
                    onClick={() => setShowEyaQuizText(!showEyaQuizText)}
                    className="text-accent hover:text-accent/80 font-semibold mt-2 text-sm flex items-center gap-1 transition-colors"
                  >
                    {showEyaQuizText ? "Voir moins" : "Voir plus"}
                    <ArrowRight className={`w-4 h-4 transition-transform ${showEyaQuizText ? "rotate-90" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* EYA GAMES Section */}
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/30 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl -z-10" />

            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/3">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTQQVIi3syCViOyzFIJZoXh8jxJHzMg6YVmVgPvKh_oQ&s"
                  alt="EYA GAMES"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="w-full md:w-2/3 space-y-3">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-purple-500" />
                  EYA GAMES
                </h3>
                <div className="text-muted-foreground">
                  <p className={showEyaQuizText ? "" : "line-clamp-2"}>
                    NSIA ASSURANCES, assureur officiel et partenaire de cette première édition des EYA GAMES! Félicitations à tous les participants qui ont fait preuve de persévérance, dépassement de soi et fairplay.
                  </p>
                  <button
                    onClick={() => setShowEyaQuizText(!showEyaQuizText)}
                    className="text-purple-500 hover:text-purple-400 font-semibold mt-2 text-sm flex items-center gap-1 transition-colors"
                  >
                    {showEyaQuizText ? "Voir moins" : "Voir plus"}
                    <ArrowRight className={`w-4 h-4 transition-transform ${showEyaQuizText ? "rotate-90" : ""}`} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center space-y-4 pt-8">
            <p className="text-muted-foreground">
              Plus de photos et vidéos seront ajoutées après l'événement
            </p>
            <div className="flex items-center justify-center gap-2 text-accent">
              <span className="text-sm font-medium">Édition 2026 à venir</span>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
