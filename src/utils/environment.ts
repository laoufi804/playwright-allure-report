/**
 * FICHIER : Configuration d'environnement.
 * ROLE : Charge .env et centralise URL et identifiants avec valeurs par défaut.
 * EXECUTION : dotenv est exécuté à l'importation du module.
 * SORTIE : Expose l'objet environment.
 */
import dotenv from 'dotenv';
dotenv.config();

export const environment = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  username: process.env.STANDARD_USER ?? 'standard_user',
  password: process.env.PASSWORD ?? 'secret_sauce'
};
