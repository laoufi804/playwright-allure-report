/**
 * FICHIER : Fonctions utilitaires.
 * ROLE : Regroupe capture de diagnostic et formatage monétaire.
 * EXECUTION : Les fonctions s'exécutent uniquement lorsqu'elles sont appelées.
 * SORTIE : Produit une capture PNG ou une chaîne monétaire.
 */
import { Page } from '@playwright/test';

// Capture la page entière pour faciliter l’analyse d’un scénario ou d’une anomalie.
export async function captureDiagnostic(page: Page, name: string): Promise<void> {
  await page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
}

// Transforme un nombre en montant au format dollar avec deux décimales.
export function currency(value: number): string {
  return `$${value.toFixed(2)}`;
}
