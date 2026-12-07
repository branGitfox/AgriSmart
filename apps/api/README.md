# AgriSmart

![Photo d’AgriSmart](apps/web/public/image.png)

AgriSmart est une plateforme centrée sur les problèmes d’irrigation en agriculture. Elle aide les exploitants à repérer les parcelles qui nécessitent une intervention et à suivre l’humidité, les conditions météo et les actions d’irrigation depuis une même interface.

Le dépôt contient actuellement l’application web. Les écrans d’authentification et plusieurs données du tableau de bord sont des interfaces de démonstration ; aucun service backend d’authentification ou de persistance n’est fourni ici.

## Fonctionnalités

- Tableau de bord de l’exploitation et suivi des besoins en irrigation
- Carte permettant de consulter et de délimiter les parcelles
- Suivi de l’humidité, des données météo et des alertes liées aux parcelles
- Recommandations et historique des interventions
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
