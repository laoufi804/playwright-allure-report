/**
 * FICHIER : Types des jeux de données.
 * ROLE : Décrit la structure attendue des utilisateurs, clients et produits.
 * EXECUTION : Utilisé par TypeScript pendant le contrôle des types ; interfaces effacées à l'exécution.
 * SORTIE : Fournit des contrats de typage sans code JavaScript généré.
 */
export interface UserCredentials {
  username: string;
  password: string;
  description?: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface ProductData {
  name: string;
  price: number;
}
