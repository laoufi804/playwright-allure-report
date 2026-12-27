# Jeux de données JSON

Les fichiers de ce dossier restent en JSON strict : JSON ne permet pas les commentaires intégrés (`//` ou `/* */`). Cette fiche décrit donc leur rôle sans modifier leur syntaxe.

| Fichier | Rôle | Utilisation | Résultat attendu |
|---|---|---|---|
| `users.json` | Comptes de test : standard, bloqué, invalide, mauvais mot de passe et vide. | Importé par les tests de connexion et la fixture personnalisée. | Fournit les identifiants utilisés dans les scénarios. |
| `products.json` | Références de noms et prix des produits SauceDemo. | Importé par les tests du catalogue. | Permet de comparer l'interface à des valeurs attendues. |
| `cart.json` | Produit unique et liste de produits à ajouter. | Importé par les tests panier et checkout. | Alimente les actions d'ajout et de suppression. |
| `checkout.json` | Coordonnées client valides et variantes incomplètes. | Importé par les tests de commande. | Fournit les valeurs de formulaire selon le scénario. |
| `negative.json` | Messages d'erreur attendus pour les cas négatifs. | Importé par les tests de connexion. | Centralise les textes vérifiés par les assertions. |

Ces données sont chargées par les imports TypeScript ; elles ne sont pas exécutées comme des scripts indépendants.
