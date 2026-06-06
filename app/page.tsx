"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { inscriptionSchema, categories } from "@/lib/validations";

export default function Home() {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      // Validation
      const validatedData = inscriptionSchema.parse(formData);
      
      // TODO: Upload photo to Supabase Storage
      // TODO: Insert data into Supabase
      
      console.log("Form submitted:", validatedData);
      setSubmitSuccess(true);
      
      // Reset form
      setFormData({
        nom: "",
        prenoms: "",
        whatsapp: "",
        categorie: "",
        photo: null,
      });
    } catch (error) {
      if (error instanceof Error) {
        // Parse Zod errors
        const fieldErrors: Record<string, string> = {};
        // TODO: Parse Zod error properly
        setErrors(fieldErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, photo: file });
    }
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
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-extrabold text-foreground mb-4">
              Rejoignez l'aventure
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Inscrivez-vous pour participer à EYA Vacances 2026 - 4ème Édition
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom</Label>
                <Input
                  id="nom"
                  type="text"
                  placeholder="Votre nom"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  className={errors.nom ? "border-red-500" : ""}
                />
                {errors.nom && <p className="text-sm text-red-500">{errors.nom}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="prenoms">Prénoms</Label>
                <Input
                  id="prenoms"
                  type="text"
                  placeholder="Vos prénoms"
                  value={formData.prenoms}
                  onChange={(e) => setFormData({ ...formData, prenoms: e.target.value })}
                  className={errors.prenoms ? "border-red-500" : ""}
                />
                {errors.prenoms && <p className="text-sm text-red-500">{errors.prenoms}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp">Numéro WhatsApp</Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="+225 XX XX XX XX XX"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className={errors.whatsapp ? "border-red-500" : ""}
                />
                {errors.whatsapp && <p className="text-sm text-red-500">{errors.whatsapp}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="categorie">Catégorie</Label>
                <Select
                  id="categorie"
                  value={formData.categorie}
                  onChange={(e) => setFormData({ ...formData, categorie: e.target.value })}
                  className={errors.categorie ? "border-red-500" : ""}
                >
                  <option value="">Sélectionnez une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Select>
                {errors.categorie && <p className="text-sm text-red-500">{errors.categorie}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="photo">Photo du candidat</Label>
                <Input
                  id="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className={errors.photo ? "border-red-500" : ""}
                />
                {errors.photo && <p className="text-sm text-red-500">{errors.photo}</p>}
                <p className="text-sm text-muted-foreground">
                  Formats acceptés: JPEG, PNG, WebP (max 5MB)
                </p>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Inscription en cours..." : "S'inscrire"}
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
