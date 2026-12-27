/**
 * FICHIER : Scénarios du catalogue (06 à 10).
 * ROLE : Teste affichage, détails produit et tris.
 * EXECUTION : Découvert et exécuté par Playwright ; beforeEach authentifie avant chaque test.
 * SORTIE : Produit les résultats des assertions du catalogue.
 */
import { test, expect } from '../src/fixtures/testFixtures';
import products from '../src/data/products.json';

test.describe('Catalogue produits', () => {
  test.beforeEach(async ({ pages, standardUser }) => {
    await pages.login.goto();
    await pages.login.login(standardUser.username, standardUser.password);
    await pages.inventory.expectLoaded();
  });

  // Vérifie que le catalogue affiche les six produits attendus.
// Démonstration d'un résultat Flaky.
test('06 - Afficher les six produits du catalogue', async ({ pages }, testInfo) => {

  // Vérification fonctionnelle à chaque tentative.
  await expect(pages.inventory.items).toHaveCount(6);

  // Simule une anomalie temporaire au premier essai.
  if (testInfo.retry === 0) {
    throw new Error('Erreur temporaire simulée pour démontrer Flaky');
  }
});


  // Contrôle le nom et le prix du produit de référence.
  //Provoque un échec pour allure-report : "Expected 29.99 to equal 29.99" (sans le $) mais le test passe.
  test('07 - Vérifier le nom et le prix du sac à dos', async ({ pages }) => {
    const product = pages.inventory.product(products.backpack.name);
    await expect(product.locator('.inventory_item_name')).toHaveText(products.backpack.name);
    await expect(product.locator('.inventory_item_price')).toHaveText('29.99');
  });

  // Contrôle l’ordre numérique croissant des prix après le tri.
  //Skipé pour allure-report.
  test.skip('08 - Trier les produits par prix croissant', async ({ pages }) => {
    await pages.inventory.sortBy('lohi');
    const prices = await pages.inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  // Contrôle l’ordre numérique décroissant des prix après le tri.
  test('09 - Trier les produits par prix décroissant', async ({ pages }) => {
    await pages.inventory.sortBy('hilo');
    const prices = await pages.inventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  // Contrôle l’ordre alphabétique des noms après le tri.
  test('10 - Trier les produits par ordre alphabétique', async ({ pages }) => {
    await pages.inventory.sortBy('az');
    const names = await pages.inventory.productNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
