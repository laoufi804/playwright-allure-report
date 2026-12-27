# SauceDemo — QA Automation avec Playwright & TypeScript

Projet de portfolio QA Automation couvrant 20 scénarios E2E sur [SauceDemo](https://www.saucedemo.com/).

## Prérequis
- Node.js 20 ou 22
- npm
- Git
- Java (uniquement pour les commandes Allure si le runtime Allure choisi l'exige)

## Installation
```bash
git clone <url-du-depot>
cd playwright-qa-project
cp .env.example .env
npm install
npx playwright install
```
`npm install` génère `package-lock.json`. Conservez ce fichier dans Git puis utilisez `npm ci` en CI.

## Exécution
```bash
npm test
npm run test:headed
npm run test:ui
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:smoke
npm run typecheck
```

## Architecture
- `src/pages` : Page Object Model, sélecteurs et actions métier par page.
- `src/managers/PageManager.ts` : instancie une seule fois les objets de page pour un test.
- `src/fixtures` : expose PageManager et les données de l'utilisateur standard.
- `src/data` : données JSON séparées par domaine fonctionnel.
- `src/utils` : environnement, journalisation, assertions et diagnostic.
- `tests` : 20 scénarios indépendants répartis par domaine.
- `reporting` : reporter JSON exploitable et tableau de bord HTML/CSS/JS.
- `.github/workflows` : exécution automatisée sur push et pull request.

Les objets de page reçoivent le `Page` Playwright dans leur constructeur. Le `PageManager` centralise leur création. Les fixtures Playwright assurent l'isolation du contexte et fournissent le manager au test. Les tests décrivent les intentions métier sans embarquer les sélecteurs.

## Données et secrets
Les comptes de démonstration SauceDemo sont publics et non sensibles. Les valeurs par défaut sont dans les JSON et peuvent être surchargées par `.env` (`BASE_URL`, `STANDARD_USER`, `PASSWORD`). Ne commitez jamais `.env`.

## Reporting
À chaque exécution, Playwright produit :
- `playwright-report/` : rapport HTML standard.
- `reports/playwright-report.json` : rapport JSON natif Playwright.
- `allure-results/` : résultats Allure.
- `reports/dashboard-data.json` : données issues des résultats réels du reporter personnalisé.

Générer le tableau de bord :
```bash
npm run report:dashboard
```
Puis ouvrir `reports/dashboard/index.html` dans un navigateur ou servir le dossier avec un serveur statique local. Le tableau de bord utilise les résultats du reporter, sans statistiques préremplies.

Allure :
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

Les captures, vidéos et traces en cas d'échec sont conservées dans `test-results/`. Les liens directs vers ces pièces jointes sont consultables dans le rapport HTML Playwright et Allure. Le dashboard synthétise statut, navigateur, durée et erreur.

## CI GitHub Actions
Le workflow `.github/workflows/playwright.yml` s'exécute sur push vers `main` et sur pull request. Il installe Node, les navigateurs, exécute la suite, puis publie les rapports en artifacts pendant 14 jours, y compris lorsque les tests échouent.

## Périmètre et limites connues
Les 20 tests couvrent les cas demandés. Le scénario de validation obligatoire vérifie le premier champ manquant ; SauceDemo affiche les erreurs séquentiellement. Le total de commande est contrôlé comme montant affiché, tandis que le sous-total est comparé à la valeur attendue.

Les projets Chromium, Firefox et WebKit sont configurés. La compatibilité réelle doit être confirmée par exécution dans l'environnement cible ; les résultats ne sont pas déclarés passants sans exécution.

## Guide de lecture des fichiers et jeux de données

> Les fichiers `.json`, `package.json`, `package-lock.json` et `tsconfig.json` restent au format JSON strict : ce format n'accepte pas les commentaires `//` ou `/* */`. Leur rôle et leur moment d'utilisation sont donc documentés ici plutôt que d'ajouter des commentaires qui rendraient les fichiers invalides.

### Fichiers de données (`src/data`)
- `users.json` : comptes de démonstration utilisés par les tests de connexion et la fixture `standardUser`. Les tests lisent ces valeurs au moment où le fichier de test est chargé.
- `products.json` : noms et prix de référence des produits ; importé par les tests du catalogue.
- `cart.json` : noms de produits utilisés dans les scénarios panier et dans la préparation du checkout.
- `checkout.json` : jeux de données des coordonnées client, valides ou incomplets, destinés aux tests de validation.
- `negative.json` : textes d'erreur attendus pour les scénarios négatifs d'authentification.

### Fichiers de configuration
- `package.json` : manifeste npm ; décrit les dépendances et scripts exécutables avec `npm run ...`. Lu par npm lors de l'installation et de l'exécution des scripts.
- `package-lock.json` : verrouille l'arbre exact des dépendances résolues ; utilisé notamment par `npm ci` pour reproduire l'installation. Ne pas le modifier manuellement.
- `tsconfig.json` : options du compilateur TypeScript et périmètre des fichiers contrôlés. Il est lu par `tsc` et les outils TypeScript de l'éditeur. La configuration demandée (`target: ES2022`, `module: Node16`, `moduleResolution: Node16`, etc.) est conservée.
- `.env.example` : modèle à copier en `.env`. Le fichier `.env` local n'est pas versionné grâce à `.gitignore`.
- `.gitignore` : liste les dossiers et fichiers que Git ne doit pas suivre.

### Lire les commentaires du code
Chaque fichier source commence par une fiche indiquant sa nature, son rôle, son déclenchement et son résultat. Les méthodes importantes disposent d'un commentaire local expliquant leur intention ; les détails évidents ne sont pas commentés afin de garder le code lisible.
