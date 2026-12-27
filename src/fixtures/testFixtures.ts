/**
 * FICHIER : Fixtures Playwright personnalisées.
 * ROLE : Étend les fixtures natives pour fournir PageManager et le compte standard.
 * EXECUTION : Playwright initialise les fixtures demandées par chaque test ; use transmet leur valeur.
 * SORTIE : Expose pages, standardUser et expect.
 */
import { test as base, expect } from '@playwright/test';
import { PageManager } from '../managers/PageManager';
import users from '../data/users.json';

type Fixtures = { pages: PageManager; standardUser: typeof users.standard };

export const test = base.extend<Fixtures>({
  // Crée le PageManager et le met à disposition du test pendant sa durée de vie.
  pages: async ({ page }, use) => { await use(new PageManager(page)); },
  // Fournit les identifiants du compte standard depuis users.json.
  standardUser: async ({}, use) => { await use(users.standard); }
});
export { expect };
