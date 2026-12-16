# PokéMétéo : capture des Pokémon selon la météo

Application React Native (Expo, TypeScript) qui fonctionne avec le même code dans un navigateur de bureau et sur un téléphone (Expo Go).

## Sujet

L'application récupère la météo actuelle de l'utilisateur (position GPS, ou à défaut l'adresse de son profil) et fait apparaître des Pokémon dont le type correspond au climat : feu et plante quand il fait beau, eau et électrique sous la pluie, glace et acier sous la neige, etc. L'utilisateur capture ces Pokémon, les retrouve dans sa collection, leur ajoute une note et peut les relâcher. Un Pokédex complet, filtrable par génération et par type, montre ceux qui sont déjà capturés.

## Membres du groupe et propriétaires des parties

Projet réalisé en binôme : les trois parties sont réparties entre les deux membres.

| Membre (prénom, nom) | Compte GitHub                               | Parties dont il est propriétaire                                                                   |
| -------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Thomas MARTIN        | [KomaedaN](https://github.com/KomaedaN)     | Pokémon (capture et collection) et Pokédex : partie A · Catalogue, et partie C · Données partagées |
| Anis ABDAT           | [AnisAb2002](https://github.com/AnisAb2002) | Authentification et Météo : partie B · Navigation et compte                                        |

## Version web déployée

https://pokemon.roarr.fr/

## Fonctionnalités

- **Inscription, connexion et déconnexion** par e-mail et mot de passe (Firebase Authentication). La session est conservée entre deux lancements.
- **Météo** : position GPS (expo-location) ou géocodage de l'adresse du profil, puis appel à Open-Meteo. Le fond d'écran change selon le climat (ensoleillé, nuageux, brouillard, pluie, neige, orage).
- **Apparition de Pokémon** : 4 Pokémon tirés au hasard parmi les types associés à la météo, avec un bouton pour en faire apparaître de nouveaux.
- **Capture** : un appui sur un Pokémon l'ajoute à la collection, avec une animation de capture. Un Pokémon déjà capturé tremble et ne peut pas être capturé deux fois.
- **Mes Pokémon** : la collection de l'utilisateur, mise à jour en temps réel et groupée par type principal dans une `SectionList` (titre de section collant, par exemple « Fire (3) »).
- **Détail d'un Pokémon capturé** (`/pokemon/[id]`) : modifier sa description ou le relâcher.
- **Pokédex** : les 1025 Pokémon, chargés 20 par 20 avec un défilement infini, deux filtres combinables (génération et type), et les Pokémon capturés mis en évidence.
- **Compte** : modifier son pseudo et son adresse, supprimer son compte (avec ses données).
- **Catalogue responsive** (hook `useColumns`) : 4 colonnes à partir de 1024 px, 3 à partir de 600 px, 2 en dessous.
- États de chargement, d'erreur (avec bouton Réessayer) et de liste vide sur chaque écran de données.

### Captures d'écran

| Écran                        | Web                                                                                                  | Mobile                                                                                                  |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Météo et apparitions         | <img src="docs/screenshots/meteo-web.png" width="300" alt="Météo sur le web">                        | <img src="docs/screenshots/meteo-mobile.png" width="120" alt="Météo sur mobile">                        |
| Pokédex                      | <img src="docs/screenshots/pokedex-web.png" width="300" alt="Pokédex sur le web">                    | <img src="docs/screenshots/pokedex-mobile.png" width="120" alt="Pokédex sur mobile">                    |
| Pokédex, panneau des filtres | <img src="docs/screenshots/pokedex-filtres-web.png" width="300" alt="Filtres du Pokédex sur le web"> | <img src="docs/screenshots/pokedex-filtres-mobile.png" width="120" alt="Filtres du Pokédex sur mobile"> |
| Mes Pokémon                  | <img src="docs/screenshots/mes-pokemon-web.png" width="300" alt="Mes Pokémon sur le web">            | <img src="docs/screenshots/mes-pokemon-mobile.png" width="120" alt="Mes Pokémon sur mobile">            |
| Détail d'un Pokémon          | <img src="docs/screenshots/detail-web.png" width="300" alt="Détail d'un Pokémon sur le web">         | <img src="docs/screenshots/detail-mobile.png" width="120" alt="Détail d'un Pokémon sur mobile">         |
| Compte                       | <img src="docs/screenshots/compte-web.png" width="300" alt="Compte sur le web">                      | <img src="docs/screenshots/compte-mobile.png" width="120" alt="Compte sur mobile">                      |

## API publiques utilisées

Toutes sont gratuites et sans clé.

| API                                                                                | Usage                                                          | Service                           |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------- |
| [PokéAPI](https://pokeapi.co) : `/pokemon/{id}`, `/type/{type}`, `/generation/{n}` | Données des Pokémon, liste par type et par génération          | `src/services/pokeapi-service.ts` |
| [Open-Meteo Forecast](https://open-meteo.com)                                      | Météo actuelle (température, précipitations, code météo, vent) | `src/services/weather-service.ts` |
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api)               | Conversion de l'adresse du profil en coordonnées               | `src/services/weather-service.ts` |

Chaque service utilise `fetch`, vérifie `response.ok`, type la réponse (DTO dans `src/models/`) et la convertit en modèle de l'application (`convertPokemonData`, `toWeather`). Les réponses de la PokéAPI sont gardées en cache mémoire pour ne pas refaire les mêmes requêtes.

## Schéma des collections Firebase (Firestore)

```
users/{uid}                              CRUD B (Navigation et compte)
  uid: string
  email: string
  pseudo: string        (50 caractères max)
  address: string       (200 caractères max)

users/{uid}/capturedPokemons/{pokemonId} CRUD A (Catalogue)
  description: string   (500 caractères max)
  (l'identifiant du document est le numéro du Pokémon)
```

| CRUD                   | Créer                        | Lire                         | Modifier                         | Supprimer                     |
| ---------------------- | ---------------------------- | ---------------------------- | -------------------------------- | ----------------------------- |
| A · `capturedPokemons` | Capture depuis l'écran Météo | Mes Pokémon, Pokédex         | Description dans `/pokemon/[id]` | Relâcher dans `/pokemon/[id]` |
| B · `users`            | À l'inscription              | Profil chargé à la connexion | Pseudo et adresse dans Compte    | Suppression du compte         |

Chaque utilisateur ne voit que ses propres données : les documents sont rangés sous `users/{uid}` et les règles de `firestore.rules` n'autorisent la lecture et l'écriture que si `request.auth.uid == uid`.

## Parcours de navigation

Navigation avec Expo Router (`src/app/`) : une pile racine protégée par l'authentification (`Stack.Protected`), qui contient les onglets et les écrans de détail. Sur le web, l'URL suit la navigation et une page de détail s'ouvre directement depuis son adresse.

| Écran                                                         | URL                                        | Fichier                       | Accès      |
| ------------------------------------------------------------- | ------------------------------------------ | ----------------------------- | ---------- |
| Connexion                                                     | `/sign-in`                                 | `src/app/(auth)/sign-in.tsx`  | Déconnecté |
| Inscription                                                   | `/sign-up`                                 | `src/app/(auth)/sign-up.tsx`  | Déconnecté |
| Accueil (redirige vers Météo)                                 | `/`                                        | `src/app/(tabs)/index.tsx`    | Connecté   |
| Météo (onglet)                                                | `/weather`                                 | `src/app/(tabs)/weather.tsx`  | Connecté   |
| Pokédex (onglet)                                              | `/pokedex`                                 | `src/app/(tabs)/pokedex.tsx`  | Connecté   |
| Mes Pokémon (onglet, partie C : SectionList groupée par type) | `/captured`                                | `src/app/(tabs)/captured.tsx` | Connecté   |
| Compte (onglet)                                               | `/account`                                 | `src/app/(tabs)/account.tsx`  | Connecté   |
| Détail d'un Pokémon capturé (route dynamique)                 | `/pokemon/[id]`, par exemple `/pokemon/25` | `src/app/pokemon/[id].tsx`    | Connecté   |
| Rencontre                                                     | `/encounter`                               | `src/app/encounter/index.tsx` | Connecté   |
| Page introuvable                                              | toute autre URL                            | `src/app/+not-found.tsx`      | Tous       |

## Architecture (MVC)

```
src/
  app/          Écrans (vues) : routes Expo Router, aucun fetch ni appel Firebase
  components/   Composants d'affichage purs (carte Pokémon, filtres, badges, messages d'état)
  hooks/        Contrôleurs : état de l'écran et appels aux services (usePokedex, useWeather...)
  context/      État partagé : AuthContext (utilisateur connecté et son profil)
  models/       Types et logique métier pure (Pokemon, Weather, filtres, types par météo)
  services/     Accès aux données : PokéAPI, Open-Meteo, Firebase Auth, Firestore, localisation
```

Le `AuthContext` est partagé par tous les écrans connectés (Météo, Mes Pokémon, Pokédex, Compte, détail) via le hook `useAuth`.

## Partie C : données partagées

- **Context partagé** : `AuthContext` (`src/context/auth-context.tsx`) fournit l'utilisateur connecté et son profil à tous les écrans via `useAuth`.
- **`SectionList` groupée par le modèle** : l'onglet Mes Pokémon (`src/app/(tabs)/captured.tsx`) affiche la collection rangée par type principal, avec un titre collant par section (« Fire (3) », « Poison (5) »...). Le regroupement est fait par la fonction pure `groupByType(pokemons)` de `src/models/pokemon-api.ts`, qui renvoie la structure `[{ title, data }]` attendue par la `SectionList` (sections triées par nom de type, Pokémon triés par numéro). La vue découpe ensuite chaque section en lignes avec `toRows` pour garder la grille responsive de `useColumns`, et réutilise la cellule `PokemonCell` du catalogue.
- **`useFocusEffect`** : voir la section suivante.

## Rafraîchissement au focus (`useFocusEffect`)

Écran concerné : l'onglet **Mes Pokémon**, via le hook `useCapturedPokemons` (`src/hooks/use-captured-pokemons.ts`).

Quand l'écran prend le focus, le hook ouvre l'abonnement Firestore (`onSnapshot` sur `users/{uid}/capturedPokemons`) et charge les Pokémon depuis la PokéAPI. Quand l'écran perd le focus, la fonction de nettoyage ferme l'abonnement.

Pourquoi `useFocusEffect` plutôt que `useEffect` : les onglets restent montés quand on en change, donc un `useEffect` garderait l'abonnement ouvert en arrière-plan. `useFocusEffect` l'ouvre seulement quand l'onglet est affiché et le ferme quand on le quitte, ce qui garantit une liste à jour à chaque retour sur l'écran.

## Lancement du projet

### Prérequis

- Node.js 24 LTS (certains paquets Firebase demandent Node 24.12 ou plus) et npm
- L'application Expo Go sur le téléphone (même réseau Wi-Fi que l'ordinateur)
- Un projet Firebase

### 1. Configurer Firebase

1. Dans la [console Firebase](https://console.firebase.google.com), créer un projet.
2. **Authentication** > Méthode de connexion : activer **Adresse e-mail/Mot de passe**.
3. **Firestore Database** : créer la base, puis dans l'onglet **Règles**, coller le contenu du fichier `firestore.rules` du dépôt et publier.
4. **Paramètres du projet** > Vos applications : ajouter une application **Web** et copier les valeurs de `firebaseConfig`.

### 2. Créer le fichier `.env`

À la racine du projet, copier le modèle :

```bash
cp .env.example .env
```

Sous Windows (PowerShell) : `Copy-Item .env.example .env`

Puis remplir les six variables Firebase avec les valeurs de `firebaseConfig` :

| Variable                                   | Valeur de `firebaseConfig` |
| ------------------------------------------ | -------------------------- |
| `EXPO_PUBLIC_FIREBASE_API_KEY`             | `apiKey`                   |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN`         | `authDomain`               |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID`          | `projectId`                |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET`      | `storageBucket`            |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId`        |
| `EXPO_PUBLIC_FIREBASE_APP_ID`              | `appId`                    |

Les deux variables d'API (`EXPO_PUBLIC_POKEMON_API` et `EXPO_PUBLIC_WEATHER_API`) sont déjà remplies dans `.env.example`.

### 3. Installer et lancer

```bash
npm install
npx expo start
```

- **Web** : appuyer sur `w` dans le terminal.
- **Mobile** : scanner le QR code avec Expo Go (Android) ou l'appareil photo (iOS).

Au premier lancement, créer un compte depuis l'écran d'inscription. Autoriser la localisation donne la météo de la position actuelle ; sinon, l'adresse saisie dans le profil est utilisée.

### Vérifications

```bash
npx tsc --noEmit
npx expo lint
```

### Déploiement web

La version web (https://pokemon.roarr.fr/) est déployée avec Docker, à partir du `Dockerfile` et du `compose.yml` du dépôt :

1. Une première étape (image `node:22-alpine`) installe les dépendances avec `npm ci` puis exporte le site statique avec `npx expo export --platform web` dans `dist/`.
2. Une seconde étape (image `caddy:2-alpine`) sert ce dossier sur le port 1212, en renvoyant toute URL inconnue vers `index.html` pour que les routes comme `/pokemon/25` s'ouvrent directement.

Le fichier `.env` doit être présent à la racine au moment du build, car les variables `EXPO_PUBLIC_*` sont intégrées au site lors de l'export.

```bash
docker compose up -d --build
```

Le site est alors accessible sur le port 1212 de la machine.

## Bonus réalisés

- **API native du téléphone** : localisation (expo-location) pour obtenir la météo de la position actuelle.
- **Animations** (react-native-reanimated) : animation de capture (fondu et zoom), tremblement d'un Pokémon déjà capturé, panneau de filtres qui glisse depuis le bas.
- **Cache** : cache mémoire des réponses de la PokéAPI (Pokémon, types, générations) pour éviter les requêtes répétées.
