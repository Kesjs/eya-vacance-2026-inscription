"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inscriptionSchema, categories } from "@/lib/validations";
import { supabase } from "@/lib/supabase";
import { ArrowRight, Upload, Mic, Smile, Music, FileText, Zap, Calendar, Trophy } from "lucide-react";

export default function Home() {
  const [showForm, setShowForm] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [formData, setFormData] = useState({
    nom: "",
    prenoms: "",
    whatsapp: "",
    categorie: "",
    photo: null as File | null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Compte à rebours jusqu'au 15 Juillet 2026
  useEffect(() => {
    const targetDate = new Date("2026-07-15T23:59:59").getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleParticipate = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setShowForm(true);
      setIsTransitioning(false);
    }, 300);
  };

  const handleBack = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setShowForm(false);
      setIsTransitioning(false);
    }, 300);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const validatedData = inscriptionSchema.parse(formData);

      // Upload photo to Supabase storage if exists
      let photoUrl = "";
      if (validatedData.photo) {
        const fileExt = validatedData.photo.name.split('.').pop();
        const fileName = `${Date.now()}.${fileExt}`;
        const filePath = `photos/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('photos')
          .upload(filePath, validatedData.photo);

        if (uploadError) {
          throw new Error("Erreur lors du téléchargement de la photo");
        }

        const { data: { publicUrl } } = supabase.storage
          .from('photos')
          .getPublicUrl(filePath);

        photoUrl = publicUrl;
      }

      // Insert inscription data
      const { data, error } = await supabase
        .from('inscriptions')
        .insert([{
          nom: validatedData.nom,
          prenoms: validatedData.prenoms,
          whatsapp: validatedData.whatsapp,
          categorie: validatedData.categorie,
          photo_url: photoUrl,
        }])
        .select();

      if (error) {
        throw new Error("Erreur lors de l'inscription");
      }

      setSubmitSuccess(true);

      setFormData({
        nom: "",
        prenoms: "",
        whatsapp: "",
        categorie: "",
        photo: null,
      });
      setPhotoPreview(null);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ general: error instanceof Error ? error.message : "Une erreur est survenue lors de l'inscription" });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const categoryIcons: Record<string, any> = {
    "Interprétation": Mic,
    "Humour": Smile,
    "Chorégraphie": Music,
    "Slam": FileText,
    "Battle Rap": Zap,
  };

  const categoryColors: Record<string, string> = {
    "Interprétation": "text-purple-500",
    "Humour": "text-orange-500",
    "Chorégraphie": "text-pink-500",
    "Slam": "text-blue-500",
    "Battle Rap": "text-red-500",
  };

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-background" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Inscription réussie !</h2>
            <p className="text-muted-foreground mb-8">
              Votre inscription a été enregistrée avec succès. Nous vous contacterons bientôt.
            </p>
            <Button onClick={() => setSubmitSuccess(false)} variant="outline">
              Nouvelle inscription
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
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
        
        {/* Éléments graphiques - Étoiles filantes */}
        <div className="absolute top-20 right-20 animate-pulse -z-10">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L25 15L40 20L25 25L20 40L15 25L0 20L15 15L20 0Z" fill="#fdc017" opacity="0.3" />
          </svg>
        </div>
        <div className="absolute bottom-32 left-16 animate-pulse -z-10" style={{ animationDelay: "1s" }}>
          <svg width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L25 15L40 20L25 25L20 40L15 25L0 20L15 15L20 0Z" fill="#fdc017" opacity="0.2" />
          </svg>
        </div>
        <div className="absolute top-1/3 left-1/3 animate-pulse -z-10" style={{ animationDelay: "2s" }}>
          <svg width="25" height="25" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 0L25 15L40 20L25 25L20 40L15 25L0 20L15 15L20 0Z" fill="#fdc017" opacity="0.25" />
          </svg>
        </div>
        
        {/* Éclaboussures de couleur */}
        <div className="absolute top-1/2 right-1/4 -z-10 opacity-10">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="80" fill="#fdc017" />
            <circle cx="60" cy="80" r="40" fill="#fdc017" />
            <circle cx="140" cy="120" r="50" fill="#fdc017" />
          </svg>
        </div>
        <div className="absolute bottom-1/3 left-1/4 -z-10 opacity-5">
          <svg width="150" height="150" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="60" fill="#fdc017" />
            <circle cx="50" cy="100" r="30" fill="#fdc017" />
            <circle cx="150" cy="100" r="40" fill="#fdc017" />
          </svg>
        </div>

        {!showForm ? (
          <div 
            className={`w-full max-w-4xl text-center space-y-12 transition-all duration-500 ${
              isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
            }`}
          >
            <div className="space-y-6 relative" key="home-content">
              <h1 className="text-5xl md:text-7xl font-permanent-marker text-foreground tracking-tighter leading-[0.9] drop-shadow-lg">
                EYA Vacances 2026
              </h1>
              
              {/* Badge de rature dynamique */}
              <div className="absolute -right-4 top-6 md:-right-8 md:top-8 transform rotate-[-2deg]">
                <div className="relative inline-block">
                  <svg
                    width="200"
                    height="60"
                    viewBox="0 0 200 60"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-32 h-12 md:w-48 md:h-16"
                  >
                    <path
                      d="M10 30 Q 30 10, 50 25 T 90 30 T 130 25 T 170 30 T 190 25"
                      stroke="#fdc017"
                      strokeWidth="28"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.9"
                    />
                    <path
                      d="M5 35 Q 25 15, 45 30 T 85 35 T 125 30 T 165 35 T 195 30"
                      stroke="#fdc017"
                      strokeWidth="22"
                      strokeLinecap="round"
                      fill="none"
                      opacity="0.7"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-white font-black italic uppercase text-sm md:text-base tracking-wide">
                    4ème ÉDITION
                  </span>
                </div>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-8">
                Le talent à l'honneur.
              </p>

              {/* Prix Badge Compact */}
              <div className="flex items-center justify-center mt-6">
                <div className="inline-flex items-center gap-2 md:gap-3 bg-gradient-to-r from-accent/20 to-accent/10 border border-accent/40 rounded-full px-4 py-2 md:px-6 md:py-3 shadow-lg shadow-accent/20">
                  <Trophy className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                  <div className="flex items-baseline gap-1 md:gap-2">
                    <span className="text-xl md:text-2xl lg:text-3xl font-black text-accent">5.000.000 FCFA</span>
                    <span className="text-xs md:text-sm font-semibold text-accent/80">à gagner</span>
                  </div>
                </div>
              </div>

              {/* Highlights Section */}
              <div className="mt-12 space-y-8 max-w-3xl mx-auto">

                {/* Catégories Highlight */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground text-center">Catégories</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {categories.map((cat, index) => {
                      const Icon = categoryIcons[cat];
                      const colorClass = categoryColors[cat];
                      return (
                        <div
                          key={cat}
                          className="flex items-center gap-2 px-4 py-3 bg-muted/50 hover:bg-accent/20 border border-muted hover:border-accent/50 rounded-xl transition-all duration-300 cursor-default group hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <Icon className={`w-5 h-5 ${colorClass} group-hover:scale-125 group-hover:drop-shadow-[0_0_8px_rgba(253,192,23,0.6)] transition-all duration-300`} />
                          <span className="font-medium text-foreground group-hover:text-accent transition-colors duration-300">{cat}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Dates Highlight - Bandeau temporel */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/10 to-transparent h-1 top-1/2 -translate-y-1/2" />
                  <div className="relative flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 bg-background px-6 py-3 rounded-full border border-muted">
                      <Calendar className="w-5 h-5 text-accent" />
                      <span className="font-semibold text-foreground">03 Juin 2026</span>
                    </div>
                    <div className="flex-1 border-t-2 border-dashed border-muted" />
                    <div className="flex items-center gap-3 bg-background px-6 py-3 rounded-full border border-muted">
                      <span className="font-semibold text-foreground">15 Juillet 2026</span>
                      <Calendar className="w-5 h-5 text-accent" />
                    </div>
                  </div>
                </div>

                {/* Compte à rebours - Style moderne */}
                <div className="bg-muted/30 border border-muted rounded-2xl p-6">
                  <div className="text-center mb-4">
                    <span className="text-sm text-muted-foreground">Temps restant pour s'inscrire</span>
                  </div>
                  <div className="flex items-center justify-center gap-3 md:gap-6">
                    {[
                      { value: timeLeft.days, label: "Jours", icon: "📅" },
                      { value: timeLeft.hours, label: "Heures", icon: "⏰" },
                      { value: timeLeft.minutes, label: "Minutes", icon: "⏱️" },
                      { value: timeLeft.seconds, label: "Secondes", icon: "⚡" },
                    ].map((item) => (
                      <div key={item.label} className="text-center">
                        <div className="w-20 h-20 md:w-24 md:h-24 bg-background rounded-2xl flex items-center justify-center border-2 border-accent/20 shadow-lg relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                          <span className="relative z-10 text-3xl md:text-4xl font-black text-foreground">
                            {item.value.toString().padStart(2, "0")}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground mt-2 block">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleParticipate}
              size="lg"
              className="h-16 px-12 text-xl font-semibold group hover:scale-105 hover:bg-transparent hover:text-white border border-transparent hover:border-accent transition-all duration-300 relative overflow-hidden"
            >
              <span className="relative z-10">Participer maintenant</span>
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              {/* Effet d'éclat */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-accent/20 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-700" />
            </Button>
          </div>
        ) : (
          <div 
            className={`w-full max-w-2xl transition-all duration-500 ${
              isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
            }`}
          >
            <div className="mb-8">
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-2 border border-muted hover:border-accent hover:bg-accent/10 rounded-lg transition-all duration-300 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                Retour
              </button>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-foreground mb-2">
                Inscription
              </h2>
              <p className="text-muted-foreground">
                Remplissez le formulaire pour participer
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-foreground font-semibold">Nom</Label>
                  <Input
                    id="nom"
                    type="text"
                    placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className={errors.nom ? "border-red-500" : "border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"}
                  />
                  {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prenoms" className="text-foreground font-semibold">Prénoms</Label>
                  <Input
                    id="prenoms"
                    type="text"
                    placeholder="Vos prénoms"
                    value={formData.prenoms}
                    onChange={(e) => setFormData({ ...formData, prenoms: e.target.value })}
                    className={errors.prenoms ? "border-red-500" : "border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"}
                  />
                  {errors.prenoms && <p className="text-sm text-red-500">{errors.prenoms}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-foreground font-semibold">Numéro WhatsApp</Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="+229 XX XX XX XX XX"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className={errors.whatsapp ? "border-red-500" : "border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"}
                />
                {errors.whatsapp && <p className="text-sm text-red-500">{errors.whatsapp}</p>}
              </div>

              <div className="space-y-3">
                <Label className="text-accent font-semibold">Catégorie</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {categories.map((cat) => {
                    const Icon = categoryIcons[cat];
                    const colorClass = categoryColors[cat];
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFormData({ ...formData, categorie: cat })}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 flex items-center gap-3 cursor-default group hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1 ${
                          formData.categorie === cat
                            ? `border-accent bg-accent/20 ${colorClass}`
                            : "border-muted hover:border-accent/50"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${colorClass} group-hover:scale-125 transition-transform duration-300`} />
                        <span className="font-medium">{cat}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.categorie && <p className="text-sm text-red-500">{errors.categorie}</p>}
              </div>

              <div className="space-y-3">
                <Label htmlFor="photo">Photo du candidat</Label>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                    photoPreview
                      ? "border-accent bg-accent/5"
                      : "border-muted hover:border-accent/50"
                  }`}
                >
                  {photoPreview ? (
                    <div className="space-y-4">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="max-h-48 mx-auto rounded-lg object-cover"
                      />
                      <label htmlFor="photo" className="cursor-pointer">
                        <span className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                          Changer la photo
                        </span>
                      </label>
                    </div>
                  ) : (
                    <label htmlFor="photo" className="cursor-pointer space-y-4 block">
                      <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
                      <div>
                        <p className="text-foreground font-medium">
                          Cliquez pour uploader ou glissez-déposez
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          JPEG, PNG, WebP (max 5MB)
                        </p>
                      </div>
                    </label>
                  )}
                  <input
                    id="photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>
                {errors.photo && <p className="text-sm text-red-500">{errors.photo}</p>}
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Inscription en cours..." : "S'inscrire"}
              </Button>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
