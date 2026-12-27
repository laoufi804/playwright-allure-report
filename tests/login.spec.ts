/**
 * FICHIER : Scénarios d'authentification (01 à 05).
 * ROLE : Teste connexion valide, mauvais mot de passe, utilisateur inconnu, champs vides et compte bloqué.
 * EXECUTION : Découvert et exécuté par Playwright ; chaque test utilise ses fixtures isolées.
 * SORTIE : Produit les statuts et diagnostics de ces cinq scénarios.
 */
import { test, expect } from '../src/fixtures/testFixtures';
import users from '../src/data/users.json';
import negative from '../src/data/negative.json';

test.describe('Authentification', () => {
  // Vérifie qu’un compte standard peut ouvrir une session.
  test('01 - Connexion avec des identifiants valides @smoke', async ({ pages }) => {
    await pages.login.goto();
    await pages.login.login(users.standard.username, users.standard.password);
    await pages.inventory.expectLoaded();
  });

  // Vérifie le refus d’un mot de passe incorrect.
  test('02 - Refuser un mot de passe incorrect', async ({ pages }) => {
    await pages.login.goto();
    await pages.login.login(users.wrongPassword.username, users.wrongPassword.password);
    await pages.login.expectError(negative.invalidLoginError);
  });

  // Vérifie le refus d’un nom d’utilisateur inconnu.
  test('03 - Refuser un utilisateur inexistant', async ({ pages }) => {
    await pages.login.goto();
    await pages.login.login(users.invalid.username, users.invalid.password);
    await pages.login.expectError(negative.invalidLoginError);
  });

  // Vérifie la validation lorsque les deux champs sont laissés vides.
  test('04 - Afficher une erreur lorsque les identifiants sont vides', async ({ pages }) => {
    await pages.login.goto();
    await pages.login.login(users.empty.username, users.empty.password);
    await pages.login.expectError('Username is required');
  });

  // Vérifie le message affiché pour le compte verrouillé.
  test('05 - Refuser la connexion de l’utilisateur bloqué', async ({ pages }) => {
    await pages.login.goto();
    await pages.login.login(users.locked.username, users.locked.password);
    await pages.login.expectError(negative.lockedUserError);
  });
});
