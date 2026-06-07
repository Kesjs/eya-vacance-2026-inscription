"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitSuccess(true);
      setIsSubmitting(false);
      setFormData({
        nom: "",
        email: "",
        sujet: "",
        message: "",
      });
    }, 1000);
  };

  if (submitSuccess) {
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
          
          <div className="text-center max-w-md bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-background" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Message envoyé !</h2>
            <p className="text-muted-foreground mb-8">
              Nous vous répondrons dans les plus brefs délais.
            </p>
            <Button onClick={() => setSubmitSuccess(false)} variant="outline">
              Envoyer un autre message
            </Button>
          </div>
        </main>
      </div>
    );
  }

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
              Contactez-nous
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une question ? N'hésitez pas à nous contacter
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8 space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Nos Coordonnées</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Adresse</h3>
                    <p className="text-sm text-muted-foreground">
                      Centre communautaire EYA AKPAKPA<br />
                      Place Québec en face du stade René Pleven<br />
                      Cotonou, Bénin
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Téléphone</h3>
                    <a
                      href="tel:+2290158912988"
                      className="text-sm text-accent hover:text-accent-hover transition-colors"
                    >
                      (+229) 01 58 91 29 88
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <a
                      href="mailto:contact@eyavacances.bj"
                      className="text-sm text-accent hover:text-accent-hover transition-colors"
                    >
                      contact@eyavacances.bj
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-background/80 backdrop-blur-sm border border-muted rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Envoyez-nous un message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nom" className="text-foreground font-semibold">Nom</Label>
                  <Input
                    id="nom"
                    type="text"
                    placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-semibold">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sujet" className="text-foreground font-semibold">Sujet</Label>
                  <Input
                    id="sujet"
                    type="text"
                    placeholder="Sujet de votre message"
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    className="border-muted hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground font-semibold">Message</Label>
                  <textarea
                    id="message"
                    placeholder="Votre message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full min-h-[120px] px-3 py-2 border border-muted rounded-lg bg-background hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 resize-none focus:outline-none focus:ring-2 focus:ring-accent/50"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Envoyer le message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
