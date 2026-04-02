# CarRental 🚗

Application de location de voitures au Maroc. Next.js 16, SQLite (Drizzle ORM), Tailwind CSS.

## Fonctionnalités

**Côté client :**
- Catalogue de voitures avec filtres (catégorie, transmission)
- Page détail avec caractéristiques
- Formulaire de réservation avec calcul automatique du prix
- Vérification de disponibilité (chevauchement de dates)
- Interface bilingue FR/EN

**Panneau admin :**
- Tableau de bord avec statistiques (réservations, CA, voitures actives)
- Gestion des voitures (ajouter, modifier, supprimer)
- Gestion des réservations (voir, changer le statut)
- Protégé par mot de passe (par défaut : `admin123`)

## Prérequis

- Node.js 20+
- pnpm (`npm install -g pnpm`)

## Installation

```bash
# 1. Cloner le projet
git clone <votre-repo> carrental
cd carrental

# 2. Installer les dépendances
pnpm install

# 3. Créer la base de données + données de test
pnpm db:push
pnpm db:seed

# 4. Lancer le serveur de développement
pnpm dev
```

Ouvrez http://localhost:3000

## Pages

| URL | Description |
|---|---|
| `/` | Page d'accueil avec voitures en vedette |
| `/cars` | Catalogue complet avec filtres |
| `/cars/[id]` | Détail voiture + formulaire de réservation |
| `/admin` | Panneau d'administration (mot de passe : `admin123`) |
| `/admin/dashboard` | Statistiques |
| `/admin/cars` | Gérer les voitures |
| `/admin/cars/new` | Ajouter une voiture |
| `/admin/bookings` | Gérer les réservations |

## Scripts

```bash
pnpm dev          # Serveur de développement
pnpm build        # Build de production
pnpm db:push      # Créer/mettre à jour les tables
pnpm db:seed      # Remplir avec des données de test
pnpm db:reset     # Supprimer la DB + recréer + re-remplir
pnpm db:studio    # Interface visuelle pour la base de données
```

## Structure du projet

```
carrental/
├── src/
│   ├── app/
│   │   ├── (public)/cars/     # Catalogue + détail
│   │   ├── (admin)/admin/     # Panneau admin (protégé)
│   │   ├── api/               # Routes API
│   │   ├── layout.tsx         # Layout racine
│   │   ├── page.tsx           # Page d'accueil
│   │   └── globals.css        # Design system
│   ├── components/            # Composants réutilisables
│   ├── db/                    # Schéma + connexion + seed
│   ├── lib/                   # Utilitaires + validations
│   └── messages/              # Traductions EN/FR
├── local.db                   # Base SQLite locale (générée)
├── drizzle.config.ts
└── package.json
```

## Déploiement sur Cloudflare

1. Créez un compte sur [Turso](https://turso.tech) (gratuit) pour la base de données
2. Créez votre base : `turso db create carrental`
3. Récupérez l'URL : `turso db show carrental --url`
4. Créez un token : `turso db tokens create carrental`
5. Connectez votre repo GitHub à Cloudflare Pages
6. Variables d'environnement :
   - `DATABASE_URL` = URL Turso
   - `DATABASE_AUTH_TOKEN` = token Turso

## Modifier le mot de passe admin

Ouvrez `src/app/(admin)/admin/layout.tsx` et changez `ADMIN_PASSWORD`.

Pour la production, utilisez [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/applications/) (gratuit jusqu'à 50 utilisateurs).
