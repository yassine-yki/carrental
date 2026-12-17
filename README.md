#  CarRental — Plateforme de gestion de location de voitures

Une plateforme moderne de location de voitures conçue pour le marché marocain. Parcourez les véhicules disponibles, comparez les prix et effectuez vos réservations en ligne. La plateforme comprend également un tableau de bord d'administration permettant de gérer les véhicules, les réservations et les opérations de location.

**Développée avec Next.js, TypeScript, Drizzle ORM et Cloudflare D1.**

---

##  Fonctionnalités

###  Consultation des véhicules

- Consulter la flotte de véhicules disponibles.
- Filtrer les véhicules par catégorie, transmission, fourchette de prix et nombre de places.
- Consulter les caractéristiques détaillées et les galeries photos des véhicules.
- Afficher les tarifs journaliers en dirhams marocains (MAD).

###  Système de réservation

- Effectuer une demande de réservation sans créer de compte.
- Sélectionner les dates de prise en charge et de restitution.
- Calculer automatiquement la durée de location et le prix total.
- Vérifier la disponibilité des véhicules avant toute réservation.
- Empêcher les chevauchements de réservations.
- Enregistrer les coordonnées des clients et les détails des réservations.
- Mettre automatiquement à jour le statut des réservations arrivées à expiration.

###  Tableau de bord d'administration

- Consulter les statistiques des réservations et les revenus générés.
- Gérer la flotte de véhicules (ajout, modification et suppression).
- Consulter et gérer les réservations des clients.
- Modifier le statut des réservations.
- Suivre la disponibilité des véhicules et leur état d'entretien.

###  Internationalisation

- Interfaces disponibles en français et en anglais.
- Fichiers de traduction centralisés.
- Possibilité de changer de langue dans l'application.

---

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework React et routage de l'application |
| [React 19](https://react.dev/) | Création de l'interface utilisateur |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS 4](https://tailwindcss.com/) | Mise en forme et design |
| [Drizzle ORM](https://orm.drizzle.team/) | Requêtes et gestion du schéma de la base de données |
| [Cloudflare D1](https://developers.cloudflare.com/d1/) | Base de données SQL |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/) | Hébergement et déploiement |
| [OpenNext](https://opennext.js.org/cloudflare) | Adaptateur de déploiement Next.js |
| [Zod](https://zod.dev/) | Validation des données |
| [next-intl](https://next-intl.dev/) | Gestion du multilinguisme |

---

##  Structure du projet

```text
carrental/
├── src/
│   ├── app/
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   │       ├── dashboard/
│   │   │       ├── cars/
│   │   │       └── bookings/
│   │   │
│   │   ├── (public)/
│   │   │   └── cars/
│   │   │       ├── [id]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   │   ├── cars/
│   │   │   │   ├── bookings/
│   │   │   │   └── stats/
│   │   │   ├── bookings/
│   │   │   └── cars/
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── booking-form.tsx
│   │   ├── car-card.tsx
│   │   ├── car-filters.tsx
│   │   ├── car-form.tsx
│   │   ├── footer.tsx
│   │   ├── image-gallery.tsx
│   │   └── navbar.tsx
│   │
│   ├── db/
│   │   ├── schema.ts
│   │   ├── index.ts
│   │   ├── seed.ts
│   │   └── auto-transition.ts
│   │
│   ├── lib/
│   │   ├── validations/
│   │   ├── locale-context.tsx
│   │   └── utils.ts
│   │
│   └── messages/
│       ├── en.json
│       └── fr.json
│
├── drizzle.config.ts
├── wrangler.jsonc
├── open-next.config.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

##  Installation et démarrage

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- Node.js 20 ou une version ultérieure.
- pnpm.
- Un compte Cloudflare pour la base de données D1 et le déploiement.

### 1. Cloner le dépôt

```bash
git clone https://github.com/yassine-yki/carrental.git

cd carrental
```

### 2. Installer les dépendances

```bash
pnpm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à partir du fichier d'exemple fourni :

```bash
cp .env.example .env
```

L'application utilise actuellement une liaison Cloudflare D1 nommée `DB`, configurée dans `wrangler.jsonc`.

Pour le déploiement, configurez la base de données Cloudflare D1 correspondante ainsi que sa liaison.

### 4. Lancer l'application

```bash
pnpm dev
```

Le serveur de développement sera accessible à l'adresse suivante :

[http://localhost:3000](http://localhost:3000)

**Remarque :** L'application accède à sa base de données via l'environnement d'exécution Cloudflare. Un environnement local compatible avec Cloudflare et une configuration de D1 peuvent être nécessaires pour utiliser les fonctionnalités liées à la base de données.

---

## 📜 Scripts disponibles

| Commande | Description |
|---|---|
| `pnpm dev` | Lancer le serveur de développement Next.js |
| `pnpm build` | Construire l'application pour la production |
| `pnpm start` | Démarrer l'application en mode production |
| `pnpm lint` | Exécuter ESLint |
| `pnpm db:generate` | Générer les migrations Drizzle |
| `pnpm db:push` | Appliquer les modifications du schéma via la connexion SQLite configurée |
| `pnpm db:seed` | Insérer des données d'exemple dans la base de données |
| `pnpm db:studio` | Ouvrir Drizzle Studio |
| `pnpm cf:preview` | Construire et prévisualiser l'application sur Cloudflare |
| `pnpm cf:deploy` | Construire et déployer l'application sur Cloudflare |

---

## 🗄️ Base de données

L'application utilise Drizzle ORM avec un schéma relationnel SQL.

Les principales entités de la base de données sont :

**Cars (Véhicules)**

- Informations générales, caractéristiques, tarifs et disponibilité.
- Catégories : Économique, Compacte, SUV, Luxe et Van.
- Type de transmission et type de carburant.

**Car Images (Images des véhicules)**

- Plusieurs images associées à chaque véhicule.
- Gestion de l'ordre d'affichage et des descriptions des images.

**Bookings (Réservations)**

- Coordonnées des clients.
- Dates et durée de location.
- Historique des tarifs appliqués.
- Mode de paiement et statut de réservation.

### Cycle de vie d'une réservation

```text
En attente → Confirmée → En cours → Terminée
     │
     └──────────────→ Annulée
```

Les réservations arrivées à expiration sont automatiquement mises à jour en fonction de leur statut actuel.

---

## 🔌 Routes API

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/api/cars` | Récupérer les véhicules disponibles avec filtres |
| GET | `/api/cars/[id]` | Récupérer les détails d'un véhicule |
| POST | `/api/bookings` | Créer une réservation |
| GET | `/api/bookings` | Vérifier la disponibilité d'un véhicule |
| GET | `/api/admin/cars` | Récupérer tous les véhicules |
| POST | `/api/admin/cars` | Ajouter un véhicule |
| GET | `/api/admin/bookings` | Récupérer toutes les réservations |
| PATCH | `/api/admin/bookings` | Modifier le statut d'une réservation |
| GET | `/api/admin/stats` | Récupérer les statistiques du tableau de bord |

---

## ☁️ Déploiement

Le projet est configuré pour être déployé sur Cloudflare à l'aide d'OpenNext.

La configuration de déploiement comprend :

- Cloudflare Workers
- Cloudflare D1
- Adaptateur OpenNext pour Cloudflare

Pour construire et prévisualiser l'application :

```bash
pnpm cf:preview
```

Pour déployer l'application :

```bash
pnpm cf:deploy
```

Avant le déploiement, assurez-vous que votre base de données Cloudflare D1 est correctement configurée et que son schéma a été appliqué.

---

## Sécurité

Le système de connexion administrateur actuel repose sur une vérification de mot de passe côté client, adaptée uniquement à une démonstration. Il ne fournit ni authentification côté serveur ni autorisation des routes API.

Avant toute utilisation en production, il est nécessaire de mettre en place un véritable système d'authentification et de protéger toutes les routes API réservées à l'administration.

---

##  Auteur

**Yassine**

GitHub : [@yassine-yki](https://github.com/yassine-yki)

---

<p align="center">Développé avec ❤️ grâce à Next.js et Cloudflare.</p>
