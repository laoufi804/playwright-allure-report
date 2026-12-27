/**
 * FICHIER : Scénarios du panier (11 à 15).
 * ROLE : Teste ajout, ajout multiple, suppression et contenu du panier.
 * EXECUTION : Découvert et exécuté par Playwright ; beforeEach prépare une session authentifiée.
 * SORTIE : Produit les résultats des cinq scénarios panier.
 */
import { test, expect } from '../src/fixtures/testFixtures';
import cartData from '../src/data/cart.json';

test.describe('Gestion du panier', () => {
  test.beforeEach(async ({ pages, standardUser }) => {
    await pages.login.goto();
    await pages.login.login(standardUser.username, standardUser.password);
    await pages.inventory.expectLoaded();
  });

  // Vérifie qu’un article ajouté apparaît dans le badge du panier.
  test('11 - Ajouter un produit au panier', async ({ pages }) => {
    await pages.inventory.addProduct(cartData.singleProduct);
    await expect(pages.inventory.cartLink).toHaveText('1');
  });

  // Vérifie que le badge reflète l’ajout de plusieurs articles.
  test('12 - Ajouter plusieurs produits au panier', async ({ pages }) => {
    for (const name of cartData.multipleProducts) await pages.inventory.addProduct(name);
    await expect(pages.inventory.cartLink).toHaveText('2');
  });

  // Vérifie le retrait d’un article directement depuis le catalogue.
  test('13 - Supprimer un produit depuis le catalogue', async ({ pages }) => {
    await pages.inventory.addProduct(cartData.singleProduct);
    await pages.inventory.removeProduct(cartData.singleProduct);
    await expect(pages.inventory.cartLink).toHaveText('');
  });

  // Vérifie que le produit ajouté est présent dans la page panier.
  test('14 - Vérifier le contenu du panier', async ({ pages }) => {
    await pages.inventory.addProduct(cartData.singleProduct);
    await pages.inventory.openCart();
    await pages.cart.expectProductCount(1);
    await expect(pages.cart.product(cartData.singleProduct)).toBeVisible();
  });

  // Vérifie la suppression d’un article depuis la page panier.
  test('15 - Supprimer un produit depuis le panier', async ({ pages }) => {
    await pages.inventory.addProduct(cartData.singleProduct);
    await pages.inventory.openCart();
    await pages.cart.removeProduct(cartData.singleProduct);
    await pages.cart.expectProductCount(0);
  });
});
