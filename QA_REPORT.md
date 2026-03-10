# QA Report

## 1. Unit Tests Ecrits

- `add(a, b)`
- `subtract(a, b)`
- `multiply(a, b)`
- `divide(a, b)`
- cas d'erreur: division par zero

Resultat actuel:

- nombre total de tests: 5
- statut: tous les tests passent localement

## 2. Verification Lint

Outil utilise: ESLint

Points verifies:

- variables inutilisees
- style de base et erreurs JavaScript frequentes

Resultat actuel:

- statut: conforme (aucune erreur bloquante)

## 3. Revue de Code (Pull Requests)

Synthese des reviews:

- PR #1: structure initiale du projet validee
- PR #2: ajout de tests supplementaires et validation
- PR #3: correction d'un conflit de merge documentee

Exemples de feedback recus:

- ajouter un test pour la division par zero
- clarifier les messages de commit
- garder une convention de nommage coherent

## 4. Actions Correctives

- ajout du test manquant pour l'erreur de division
- harmonisation des noms de branches (`feature/...`)
- nettoyage de code mineur pour respecter le lint

## 5. Conclusion QA

L'utilisation conjointe des tests, du lint et des revues de code a permis d'identifier rapidement les problemes, d'ameliorer la lisibilite du code et de reduire les risques d'erreurs lors des integrations.
