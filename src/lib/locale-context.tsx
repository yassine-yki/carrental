"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

type Locale = "fr" | "en";

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

// ── Flat translation dictionaries ─────────────────────────────
// Kept inline so every component gets translations without async loading.
// The keys mirror the JSON structure but flattened with dots.
const translations: Record<Locale, Record<string, string>> = {
  fr: {
    // Nav
    "nav.home": "Accueil",
    "nav.cars": "Nos Voitures",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    // Home
    "home.hero.title": "Louez la voiture idéale au Maroc",
    "home.hero.subtitle": "Des véhicules de qualité aux meilleurs prix. Réservez en ligne, payez à la prise en charge.",
    "home.hero.cta": "Voir les voitures",
    "home.features.noCreditCard": "Pas de carte bancaire",
    "home.features.noCreditCardDesc": "Payez en espèces à la prise en charge du véhicule",
    "home.features.freeCancel": "Annulation gratuite",
    "home.features.freeCancelDesc": "Annulez jusqu'à 24h avant la prise en charge sans frais",
    "home.features.support": "Support 24h/24",
    "home.features.supportDesc": "Appelez-nous à tout moment, nous sommes toujours disponibles",
    "home.fleet.title": "Notre flotte",
    "home.fleet.subtitle": "Choisissez parmi notre sélection de véhicules",
    "home.fleet.viewAll": "Voir tout",
    "home.fleet.viewAllMobile": "Voir toutes les voitures",
    // Cars listing
    "cars.title": "Notre flotte",
    "cars.available": "véhicule(s) disponible(s)",
    "cars.noResults": "Aucun véhicule trouvé",
    "cars.noResultsHint": "Essayez de modifier vos filtres",
    "cars.perDay": "/jour",
    "cars.bookNow": "Réserver",
    // Filters
    "filters.label": "Filtres",
    "filters.category": "Catégorie",
    "filters.transmission": "Transmission",
    "filters.clear": "Effacer les filtres",
    "filters.all": "Tous",
    "filters.allTransmission": "Toutes",
    // Categories
    "category.economy": "Économique",
    "category.compact": "Compacte",
    "category.suv": "SUV",
    "category.luxury": "Luxe",
    "category.van": "Utilitaire",
    // Transmission
    "transmission.manual": "Manuelle",
    "transmission.automatic": "Automatique",
    // Fuel
    "fuel.gasoline": "Essence",
    "fuel.diesel": "Diesel",
    "fuel.hybrid": "Hybride",
    "fuel.electric": "Électrique",
    // Car detail
    "detail.back": "Retour aux voitures",
    "detail.year": "Année",
    "detail.seats": "Places",
    "detail.transmission": "Transmission",
    "detail.fuel": "Carburant",
    "detail.description": "Description",
    // Booking form
    "booking.title": "Réserver cette voiture",
    "booking.minDuration": "Durée minimale",
    "booking.days": "jours",
    "booking.pickup": "Prise en charge",
    "booking.return": "Retour",
    "booking.date": "Date",
    "booking.time": "Heure",
    "booking.yourInfo": "Vos informations",
    "booking.fullName": "Nom complet",
    "booking.phone": "+212 6 XX XX XX XX",
    "booking.email": "Email (optionnel)",
    "booking.notes": "Demandes spéciales (optionnel)",
    "booking.payOnPickup": "Paiement en espèces à la prise en charge",
    "booking.submit": "Confirmer la réservation",
    "booking.submitting": "Envoi en cours...",
    "booking.minWarning": "La durée minimale est de 3 jours.",
    "booking.whatsappTitle": "Confirmation via WhatsApp",
    "booking.whatsappDesc": "J'accepte de recevoir un message de confirmation et les détails de ma réservation via WhatsApp au numéro indiqué ci-dessus.",
    "booking.whatsappHint": "Veuillez accepter la confirmation via WhatsApp pour continuer",
    "booking.success.title": "Réservation confirmée !",
    "booking.success.ref": "Référence",
    "booking.success.contact": "Nous vous contacterons via WhatsApp au",
    "booking.error.network": "Erreur réseau. Veuillez réessayer.",
    "booking.error.failed": "La réservation a échoué.",
    // Sticky bar
    "sticky.minDays": "Min. 3 jours · Espèces",
    "sticky.book": "Réserver",
    // Status
    "status.pending": "En attente",
    "status.confirmed": "Confirmée",
    "status.active": "Active",
    "status.completed": "Terminée",
    "status.cancelled": "Annulée",
    // Footer
    "footer.rights": "Tous droits réservés.",
    "footer.terms": "Conditions",
    "footer.privacy": "Confidentialité",
    "footer.contact": "Contact",
    // Admin
    "admin.back": "Retour au site",
    "admin.section": "Administration",
    "admin.dashboard": "Tableau de bord",
    "admin.cars": "Voitures",
    "admin.bookings": "Réservations",
    "admin.login.title": "Accès administrateur",
    "admin.login.desc": "Entrez le mot de passe pour accéder au panneau d'administration",
    "admin.login.password": "Mot de passe",
    "admin.login.wrong": "Mot de passe incorrect",
    "admin.login.submit": "Se connecter",
    "admin.stats.title": "Tableau de bord",
    "admin.stats.subtitle": "Vue d'ensemble de votre activité",
    "admin.stats.totalBookings": "Total réservations",
    "admin.stats.pending": "En attente",
    "admin.stats.revenue": "Chiffre d'affaires",
    "admin.stats.activeCars": "Voitures actives",
    "admin.bookings.title": "Réservations",
    "admin.bookings.none": "Aucune réservation pour le moment",
    "admin.cars.title": "Voitures",
    "admin.cars.add": "Ajouter",
    "admin.cars.none": "Aucune voiture. Ajoutez votre première voiture.",
    "admin.cars.confirmDelete": "Êtes-vous sûr de vouloir supprimer cette voiture ?",
    "admin.cars.deleteError": "Impossible de supprimer cette voiture",
    "admin.cars.available": "Disponible",
    "admin.cars.maintenance": "Maintenance",
    "admin.cars.retired": "Retiré",
    "admin.carForm.brand": "Marque",
    "admin.carForm.model": "Modèle",
    "admin.carForm.year": "Année",
    "admin.carForm.seats": "Places",
    "admin.carForm.price": "Prix/jour (MAD)",
    "admin.carForm.category": "Catégorie",
    "admin.carForm.transmission": "Transmission",
    "admin.carForm.fuel": "Carburant",
    "admin.carForm.status": "Statut",
    "admin.carForm.imageUrl": "URL de l'image",
    "admin.carForm.imageHint": "Lien vers une image du véhicule (Unsplash, R2, etc.)",
    "admin.carForm.description": "Description",
    "admin.carForm.descPlaceholder": "Description du véhicule...",
    "admin.carForm.save": "Enregistrer",
    "admin.carForm.create": "Ajouter la voiture",
    "admin.carForm.cancel": "Annuler",
    "admin.carForm.addTitle": "Ajouter une voiture",
    "admin.carForm.editTitle": "Modifier",
    "admin.carForm.back": "Retour",
    "admin.carForm.notFound": "Voiture introuvable",
  },
  en: {
    "nav.home": "Home",
    "nav.cars": "Our Cars",
    "nav.about": "About",
    "nav.contact": "Contact",
    "home.hero.title": "Rent your perfect car in Morocco",
    "home.hero.subtitle": "Quality vehicles at the best prices. Book online, pay on pickup.",
    "home.hero.cta": "Browse cars",
    "home.features.noCreditCard": "No credit card needed",
    "home.features.noCreditCardDesc": "Pay cash when you pick up the car",
    "home.features.freeCancel": "Free cancellation",
    "home.features.freeCancelDesc": "Cancel up to 24h before pickup at no cost",
    "home.features.support": "24/7 Support",
    "home.features.supportDesc": "Call us anytime, we're always here to help",
    "home.fleet.title": "Our fleet",
    "home.fleet.subtitle": "Choose from our selection of vehicles",
    "home.fleet.viewAll": "View all",
    "home.fleet.viewAllMobile": "View all cars",
    "cars.title": "Our fleet",
    "cars.available": "vehicle(s) available",
    "cars.noResults": "No vehicles found",
    "cars.noResultsHint": "Try adjusting your filters",
    "cars.perDay": "/day",
    "cars.bookNow": "Book now",
    "filters.label": "Filters",
    "filters.category": "Category",
    "filters.transmission": "Transmission",
    "filters.clear": "Clear filters",
    "filters.all": "All",
    "filters.allTransmission": "All",
    "category.economy": "Economy",
    "category.compact": "Compact",
    "category.suv": "SUV",
    "category.luxury": "Luxury",
    "category.van": "Van",
    "transmission.manual": "Manual",
    "transmission.automatic": "Automatic",
    "fuel.gasoline": "Gasoline",
    "fuel.diesel": "Diesel",
    "fuel.hybrid": "Hybrid",
    "fuel.electric": "Electric",
    "detail.back": "Back to cars",
    "detail.year": "Year",
    "detail.seats": "Seats",
    "detail.transmission": "Transmission",
    "detail.fuel": "Fuel type",
    "detail.description": "Description",
    "booking.title": "Book this car",
    "booking.minDuration": "Minimum duration",
    "booking.days": "days",
    "booking.pickup": "Pickup",
    "booking.return": "Return",
    "booking.date": "Date",
    "booking.time": "Time",
    "booking.yourInfo": "Your information",
    "booking.fullName": "Full name",
    "booking.phone": "+212 6 XX XX XX XX",
    "booking.email": "Email (optional)",
    "booking.notes": "Special requests (optional)",
    "booking.payOnPickup": "Pay cash on pickup",
    "booking.submit": "Confirm booking",
    "booking.submitting": "Submitting...",
    "booking.minWarning": "Minimum rental duration is 3 days.",
    "booking.whatsappTitle": "WhatsApp confirmation",
    "booking.whatsappDesc": "I agree to receive a confirmation message and booking details via WhatsApp at the phone number provided above.",
    "booking.whatsappHint": "Please agree to WhatsApp confirmation to continue",
    "booking.success.title": "Booking confirmed!",
    "booking.success.ref": "Reference",
    "booking.success.contact": "We'll contact you via WhatsApp at",
    "booking.error.network": "Network error. Please try again.",
    "booking.error.failed": "Booking failed.",
    "sticky.minDays": "Min. 3 days · Cash",
    "sticky.book": "Book now",
    "status.pending": "Pending",
    "status.confirmed": "Confirmed",
    "status.active": "Active",
    "status.completed": "Completed",
    "status.cancelled": "Cancelled",
    "footer.rights": "All rights reserved.",
    "footer.terms": "Terms",
    "footer.privacy": "Privacy",
    "footer.contact": "Contact",
    "admin.back": "Back to site",
    "admin.section": "Administration",
    "admin.dashboard": "Dashboard",
    "admin.cars": "Cars",
    "admin.bookings": "Bookings",
    "admin.login.title": "Admin access",
    "admin.login.desc": "Enter the password to access the admin panel",
    "admin.login.password": "Password",
    "admin.login.wrong": "Incorrect password",
    "admin.login.submit": "Log in",
    "admin.stats.title": "Dashboard",
    "admin.stats.subtitle": "Overview of your activity",
    "admin.stats.totalBookings": "Total bookings",
    "admin.stats.pending": "Pending",
    "admin.stats.revenue": "Revenue",
    "admin.stats.activeCars": "Active cars",
    "admin.bookings.title": "Bookings",
    "admin.bookings.none": "No bookings yet",
    "admin.cars.title": "Cars",
    "admin.cars.add": "Add car",
    "admin.cars.none": "No cars yet. Add your first car.",
    "admin.cars.confirmDelete": "Are you sure you want to delete this car?",
    "admin.cars.deleteError": "Cannot delete this car",
    "admin.cars.available": "Available",
    "admin.cars.maintenance": "Maintenance",
    "admin.cars.retired": "Retired",
    "admin.carForm.brand": "Brand",
    "admin.carForm.model": "Model",
    "admin.carForm.year": "Year",
    "admin.carForm.seats": "Seats",
    "admin.carForm.price": "Price/day (MAD)",
    "admin.carForm.category": "Category",
    "admin.carForm.transmission": "Transmission",
    "admin.carForm.fuel": "Fuel type",
    "admin.carForm.status": "Status",
    "admin.carForm.imageUrl": "Image URL",
    "admin.carForm.imageHint": "Link to a vehicle image (Unsplash, R2, etc.)",
    "admin.carForm.description": "Description",
    "admin.carForm.descPlaceholder": "Vehicle description...",
    "admin.carForm.save": "Save",
    "admin.carForm.create": "Add car",
    "admin.carForm.cancel": "Cancel",
    "admin.carForm.addTitle": "Add a car",
    "admin.carForm.editTitle": "Edit",
    "admin.carForm.back": "Back",
    "admin.carForm.notFound": "Car not found",
  },
};

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  // Load saved locale on mount
  useEffect(() => {
    const saved = localStorage.getItem("carrental-locale") as Locale | null;
    if (saved === "en" || saved === "fr") setLocaleState(saved);
  }, []);

  function setLocale(l: Locale) {
    setLocaleState(l);
    localStorage.setItem("carrental-locale", l);
  }

  function t(key: string): string {
    return translations[locale][key] ?? key;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
