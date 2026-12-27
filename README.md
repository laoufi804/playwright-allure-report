# Playwright & Allure Report – QA Automation Project

## Présentation du projet

Ce projet est une démonstration pratique de l'automatisation des tests avec **Playwright et TypeScript**, et de la génération de rapports avec **Allure**.

L'objectif est de découvrir le fonctionnement d'Allure, de comprendre les différents statuts d'exécution des tests et de comparer ses rapports avec le rapport HTML natif de Playwright.

Le projet s'appuie sur une suite de **20 tests automatisés** couvrant les principales fonctionnalités de l'application SauceDemo.

## Objectifs pédagogiques

- Découvrir Playwright et son fonctionnement.
- Exécuter des tests automatisés avec TypeScript.
- Comprendre les statuts Passed, Failed, Flaky et Skipped.
- Découvrir le reporting avec Allure.
- Générer et consulter un rapport Allure.
- Comparer Allure avec le rapport HTML natif de Playwright.
- Comprendre l'intérêt des retries dans la détection des tests instables.

## Technologies utilisées

- **Playwright** : automatisation des tests end-to-end.
- **TypeScript** : langage utilisé pour écrire les tests.
- **Allure** : génération de rapports de tests détaillés.
- **Node.js / npm** : environnement d'exécution et gestion des dépendances.
- **Java** : nécessaire à l'exécution de la commande Allure CLI.

## Installation

Cloner le dépôt :

```bash
git clone https://github.com/laoufi804/playwright-allure-report.git
cd playwright-allure-report
```

Installer les dépendances :

```bash
npm install
```

Installer les navigateurs Playwright :

```bash
npx playwright install
```

> Allure CLI nécessite également une installation de Java et une variable d'environnement JAVA_HOME correctement configurée.

## Exécuter les tests

Lancer toute la suite :

```bash
npx playwright test
```

Exécuter uniquement sur Chromium :

```bash
npx playwright test --project=chromium
```

Exécuter les tests avec les navigateurs visibles :

```bash
npx playwright test --headed
```

## Comprendre les statuts des tests

Pour découvrir les fonctionnalités d'Allure, certains tests peuvent être temporairement modifiés afin de provoquer différents résultats.

Ces modifications sont uniquement destinées à la démonstration. Elles ne représentent pas le comportement normal attendu des tests.

### 1. Passed – Test réussi

Un test est Passed lorsque toutes ses vérifications sont satisfaites.

Exemple :

```typescript
await expect(pages.inventory.items).toHaveCount(6);
```

Le test passe si les six produits attendus sont présents dans le catalogue.

### 2. Failed – Test en échec

Pour simuler un échec, il est possible de modifier temporairement une valeur attendue.

Exemple :

```typescript
await expect(
  product.locator('.inventory_item_price')
).toHaveText('99.99');
```

La valeur attendue est volontairement incorrecte.

Le test échoue car le prix affiché par l'application ne correspond pas à la valeur attendue.

Cette modification permet d'observer les informations d'un test en échec dans les rapports : message d'erreur, assertion, étape concernée et détails de l'exécution.

### 3. Flaky – Test instable

Un test Flaky est un test qui échoue lors d'une première tentative, puis réussit lors d'une nouvelle tentative.

Playwright permet de gérer ces nouvelles tentatives avec l'option `retries`.

Dans `playwright.config.ts` :

```typescript
retries: 2,
```

Exemple de simulation dans un test existant :

```typescript
test('09 - Trier les produits par prix décroissant',
  async ({ pages }, testInfo) => {

    await pages.inventory.sortBy('hilo');

    const prices = await pages.inventory.productPrices();

    expect(prices).toEqual(
      [...prices].sort((a, b) => b - a)
    );

    // Échec volontaire à la première tentative uniquement.
    if (testInfo.retry === 0) {
      throw new Error('Échec temporaire simulé');
    }
});
```

Explication :

- Première tentative (`retry === 0`) : le test échoue volontairement.
- Première nouvelle tentative (`retry === 1`) : le test réussit.
- Résultat final : Playwright identifie le test comme Flaky.

Cette simulation suppose que les vérifications réelles du test réussissent et que les retries sont activés.

### 4. Skipped – Test ignoré

Un test Skipped est un test que Playwright ne va pas exécuter.

Pour simuler ce statut :

```typescript
test.skip(
  '08 - Trier les produits par prix croissant',
  async ({ pages }) => {

    await pages.inventory.sortBy('lohi');

    const prices = await pages.inventory.productPrices();

    expect(prices).toEqual(
      [...prices].sort((a, b) => a - b)
    );
});
```

Playwright reconnaît le test comme ignoré et ne réalise pas les actions de son scénario.

## Générer les rapports

### Rapport HTML natif de Playwright

Après l'exécution des tests :

```bash
npx playwright show-report
```

Ce rapport permet de consulter :
- les tests réussis et échoués ;
- les tests ignorés ;
- les retries ;
- les erreurs et traces disponibles ;
- les captures d'écran et autres pièces jointes configurées.

### Rapport Allure

Après l'exécution des tests, les résultats bruts sont enregistrés dans le dossier `allure-results`.

Générer le rapport HTML Allure :

```bash
npx allure generate allure-results --clean -o allure-report
```

Ouvrir le rapport :

```bash
npx allure open allure-report
```

**Important :** la génération Allure doit être lancée même si certains tests échouent. Il faut donc exécuter la commande de génération séparément après les tests, sans la conditionner à leur réussite.

Pour une démonstration propre, supprimer les anciens résultats avant une nouvelle exécution :

```powershell
Remove-Item .\allure-results\* -Recurse -Force
```

Vérifier que le dossier existe avant d'utiliser cette commande.

## Comparaison : Playwright HTML vs Allure

| Fonctionnalité | Playwright HTML | Allure |
|---|---|---|
| Résultats Passed / Failed / Skipped | Oui | Oui |
| Détails des erreurs | Oui | Oui |
| Gestion des retries | Oui | Oui |
| Présentation des tests | Rapport natif | Rapport détaillé |
| Historique des exécutions | Limité selon la configuration | Fonctionnalités dédiées |
| Pièces jointes | Oui | Oui |
| Organisation et analyse des résultats | Simple et intégrée | Plus riche et personnalisable |

**Playwright HTML** est pratique pour consulter rapidement les résultats d'une exécution.

**Allure** apporte une présentation plus détaillée et structurée, particulièrement utile pour analyser les résultats, les erreurs, les pièces jointes et l'évolution des exécutions.

Les deux rapports sont complémentaires.

## Remise en état après la démonstration

Les modifications destinées à simuler les statuts ne doivent pas rester dans la version finale des tests.
