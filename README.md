# Atelier Git, CI et QA

Ce depot est un mini-projet pedagogique pour pratiquer trois competences fondamentales:

- version control avec Git/GitHub
- integration continue (CI) avec GitHub Actions
- qualite logicielle (QA) avec tests unitaires, lint et revue de code

## 1. Prerequis

- Node.js 20+
- npm
- Git
- Un compte GitHub

## 2. Installation locale

```bash
npm install
npm run check
```

## 3. Commandes utiles

```bash
npm start      # Lance une petite demo
npm run lint   # Verifie le style et les erreurs courantes
npm test       # Lance les tests unitaires
npm run check  # Lint + tests
```

## 4. Parcours pedagogique

### Partie A - Git (version control)

1. Initialiser le depot:

```bash
git init
git add .
git commit -m "chore: initialiser le projet"
```

2. Connecter un depot distant (GitHub):

```bash
git branch -M main
git remote add origin <URL_DU_REPO>
git push -u origin main
```

3. Travailler avec les branches:

```bash
git checkout -b feature/add-modulo
# coder, tester
git add .
git commit -m "feat: ajouter modulo"
git push -u origin feature/add-modulo
```

4. Faire une Pull Request sur GitHub, demander une review puis merger.

5. Simuler un conflit:

- deux eleves modifient la meme ligne
- chacun push sa branche
- le second merge recupere un conflit
- resolution locale puis nouveau commit

```bash
git pull origin main
# resoudre les marqueurs <<<<<<< ======= >>>>>>>
git add .
git commit -m "fix: resoudre conflit de merge"
git push
```

### Partie B - CI (GitHub Actions)

Le pipeline est defini dans `.github/workflows/ci.yml`.

Comportement attendu:

- a chaque `push` ou `pull_request`, GitHub Actions execute:
  - installation des dependances
  - lint
  - tests
- si une etape echoue, la CI est en echec
- sinon, la CI passe au vert

### Partie C - QA (qualite)

- tests unitaires dans `tests/calculator.test.js`
- regles de lint dans `eslint.config.js`
- review de code via Pull Request

## 5. Livrables a soumettre

1. Lien GitHub du projet avec historique Git (commits, branches, merge)
2. CI pipeline fonctionnelle (`.github/workflows/ci.yml`)
3. Rapport QA (`QA_REPORT.md`)
4. Rapport de reflection 200-300 mots (`REFLECTION_REPORT.md`)

## 6. Idee d'extension

Ajouter une nouvelle fonctionnalite (par exemple `modulo`) avec:

- une branche dediee
- tests associes
- correction de style si necessaire
- Pull Request + review
