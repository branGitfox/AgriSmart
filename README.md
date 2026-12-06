# AgriSmart

AgriSmart est une interface de suivi agricole conçue pour centraliser les informations d’une exploitation : parcelles, mesures, irrigation, alertes et opérations.

Le dépôt contient actuellement l’application web. Les écrans d’authentification et plusieurs données du tableau de bord sont des interfaces de démonstration ; aucun service backend d’authentification ou de persistance n’est fourni ici.

## Fonctionnalités

- Tableau de bord de l’exploitation et suivi des parcelles
- Carte permettant de consulter et de délimiter des parcelles
- Vues des données, recommandations, alertes et historiques
- Paramètres du profil et des notifications
- Assistant de démonstration avec saisie et lecture vocales, selon la prise en charge du navigateur
- Données météo courantes récupérées auprès d’Open-Meteo pour Mouila

Les demandes de démo, l’inscription, la vérification OTP et la récupération du mot de passe ne sont pas reliées à un service serveur. L’assistant utilise des réponses locales prédéfinies.

## Technologies

- React 19 et TypeScript
- Vite 8
- React Router
- Tailwind CSS 4
- React Hook Form et Yup pour les formulaires
- Axios pour les requêtes HTTP
- Leaflet pour la carte
- Recharts pour les graphiques

## Structure

```text
apps/
  docs/       Documentation du projet
  web/        Application React
```

Les pages et composants de l’application se trouvent dans `apps/web/src`. Les routes sont déclarées dans `apps/web/src/App.tsx`. Les styles et les principaux jetons visuels sont définis dans `apps/web/src/index.css`.

## Démarrage local

Prérequis : Node.js 20.19 ou plus récent, ou Node.js 22.12 ou plus récent.

```bash
cd apps/web
npm ci
npm run dev
```

Vite affiche l’adresse locale dans le terminal.

## Vérification

Depuis `apps/web` :

```bash
npm run build
npm run lint
```

La compilation de production est générée dans `apps/web/dist`. Pour la servir localement :

```bash
npm run preview
```

## Routes principales

| Route | Page |
| --- | --- |
| `/` | Accueil |
| `/login` | Connexion |
| `/signup` | Inscription |
| `/verification-code` | Vérification du code OTP |
| `/mot-de-passe-oublie` | Récupération du mot de passe |
| `/admin` | Tableau de bord |
| `/admin/exploitation` | Exploitation |
| `/admin/parcelles` | Parcelles et carte |
| `/admin/donnees` | Données |
| `/admin/recommandations` | Recommandations |
| `/admin/alertes` | Alertes |
| `/admin/historique` | Historique |
| `/admin/parametres` | Paramètres |
