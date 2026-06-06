import { z } from "zod";

export const categories = [
  "Interprétation",
  "Humour",
  "Chorégraphie",
  "Slam",
  "Battle Rap",
] as const;

export const inscriptionSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  prenoms: z.string().min(2, "Les prénoms doivent contenir au moins 2 caractères"),
  whatsapp: z.string().min(10, "Le numéro WhatsApp doit être valide"),
  categorie: z.enum(categories, {
    required_error: "Veuillez sélectionner une catégorie",
  }),
  photo: z.instanceof(File, { message: "Veuillez télécharger une photo" })
    .refine((file) => file.size <= 5 * 1024 * 1024, "La photo ne doit pas dépasser 5MB")
    .refine((file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type), "Le fichier doit être une image (JPEG, PNG ou WebP)"),
});

export type InscriptionFormData = z.infer<typeof inscriptionSchema>;

export interface Inscription {
  id: string;
  nom: string;
  prenoms: string;
  whatsapp: string;
  categorie: string;
  photo_url: string;
  created_at: string;
}
