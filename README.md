# EYA Vacances 2026 - 4ème Édition

Application web minimaliste pour les inscriptions à EYA Vacances 2026.

## Stack Technique

- **Framework**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Styling**: Composants UI personnalisés, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Validation**: Zod
- **Police**: Inter (Grotesque large)

## Design System

- **Fond de page**: #050505 (noir mat)
- **Couleur d'accent**: #FDC070 (orange)
- **Style**: Minimaliste, aéré, mobile-first
- **Typographie**: Inter, titres en gras/extrabold

## Installation

1. **Installer les dépendances**:
```bash
npm install
```

2. **Configurer Supabase**:
   - Créez un compte sur [supabase.com](https://supabase.com)
   - Créez un nouveau projet
   - Copiez votre URL et clé anon
   - Renommez `env.example` en `.env.local` et ajoutez vos credentials:
```
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_supabase
```

3. **Créer la table dans Supabase**:
   - Allez dans le SQL Editor de Supabase
   - Exécutez ce SQL:
```sql
create table inscriptions (
  id uuid default uuid_generate_v4() primary key,
  nom text not null,
  prenoms text not null,
  whatsapp text not null,
  categorie text not null,
  photo_url text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);
```

4. **Ajouter le logo**:
   - Placez votre fichier logo dans `public/logo.png`
   - Pour le favicon, placez une version en `public/favicon.ico`

## Lancer le projet

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir la page d'inscription.

## Pages

- **Page d'accueil** (`/`): Formulaire d'inscription public
- **Dashboard Admin** (`/admin`): Tableau des inscrits avec export CSV

## Structure du projet

```
eya-vacances-2026/
├── app/
│   ├── admin/
│   │   └── page.tsx          # Dashboard Admin
│   ├── globals.css           # Styles globaux
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Page d'inscription
├── components/
│   ├── header.tsx            # Header avec logo
│   └── ui/
│       ├── button.tsx        # Composant Button
│       ├── input.tsx         # Composant Input
│       ├── label.tsx         # Composant Label
│       └── select.tsx        # Composant Select
├── lib/
│   ├── supabase.ts           # Client Supabase
│   ├── utils.ts              # Utilitaires (cn)
│   └── validations.ts       # Schémas Zod
└── public/                   # Assets statiques
```

## Fonctionnalités

### Page Publique d'Inscription
- Formulaire avec validation Zod
- Champs: Nom, Prénoms, WhatsApp, Catégorie, Photo
- Upload de photo (JPEG, PNG, WebP, max 5MB)
- Message de succès après inscription

### Dashboard Admin
- Affichage du nombre total d'inscrits
- Tableau avec: Nom, Prénoms, Catégorie, WhatsApp, Date
- Export CSV des données

## Développement

Pour construire pour la production:

```bash
npm run build
npm start
```
