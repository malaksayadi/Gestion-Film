# 🎬 Gestion Film - Application Angular

Application web de gestion de films développée avec Angular.

## 📋 Description

Cette application permet de gérer une bibliothèque de films avec des fonctionnalités complètes incluant l'ajout, la modification, la suppression et la consultation de films. Le projet utilise Angular avec TypeScript pour offrir une interface utilisateur moderne et réactive.

## 🚀 Technologies utilisées

- **Angular** 20.3.3 - Framework frontend
- **TypeScript** - Langage de programmation
- **HTML/CSS** - Structure et styles
- **Angular CLI** - Outil de développement
- **Services Angular** - Gestion de la logique métier
- **Karma** - Framework de tests unitaires

## 📦 Fonctionnalités

- ✅ Ajouter un nouveau film
- ✅ Afficher la liste des films
- ✅ Modifier les informations d'un film
- ✅ Supprimer un film
- ✅ Authentification utilisateur (login)
- ✅ Interface utilisateur responsive

## 🛠️ Installation et Configuration

### Prérequis

- Node.js (version 18 ou supérieure)
- npm (Node Package Manager)
- Angular CLI 20.3.3

### Installation de Angular CLI
```bash
npm install -g @angular/cli@20.3.3
```

### Étapes d'installation

1. Cloner le repository
```bash
git clone https://github.com/malaksayadi/GestionFilm.git
cd GestionFilm
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer le serveur de développement
```bash
ng serve
```

4. Accéder à l'application
```
http://localhost:4200
```

L'application se rechargera automatiquement lors de toute modification du code source.

## 📁 Structure du projet
```
GestionFilm/
├── src/
│   ├── app/
│   │   ├── add/add-film/        # Composant d'ajout de film
│   │   ├── films/               # Composant liste des films
│   │   ├── login/               # Composant authentification
│   │   ├── model/               # Modèles de données
│   │   ├── service/             # Services Angular
│   │   │   ├── auth.service.ts
│   │   │   └── film-service.ts
│   │   ├── app.component.ts     # Composant principal
│   │   ├── app.config.ts        # Configuration
│   │   └── app.routes.ts        # Routes de l'application
│   ├── index.html               # Page HTML principale
│   ├── main.ts                  # Point d'entrée
│   └── styles.css               # Styles globaux
├── public/
│   └── favicon.ico
├── angular.json                 # Configuration Angular
├── package.json                 # Dépendances npm
├── tsconfig.json                # Configuration TypeScript
└── README.md
```

## 🔧 Commandes utiles

### Générer un nouveau composant
```bash
ng generate component nom-composant
```

### Générer un nouveau service
```bash
ng generate service nom-service
```

### Voir toutes les options de génération
```bash
ng generate --help
```

### Build de production
```bash
ng build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## 🧪 Tests

### Tests unitaires
```bash
ng test
```

Les tests sont exécutés avec Karma.

### Tests end-to-end
```bash
ng e2e
```

## 🌐 Routes de l'application

- `/` - Page d'accueil
- `/films` - Liste des films
- `/add-film` - Ajouter un nouveau film
- `/login` - Authentification

## 👥 Auteur

- **Malak Sayadi** - [malaksayadi](https://github.com/malaksayadi)

## 📧 Contact

Pour toute question, n'hésitez pas à me contacter via GitHub.

## 📚 Ressources supplémentaires

- [Documentation Angular](https://angular.dev)
- [Angular CLI Command Reference](https://angular.dev/cli)

---

⭐ N'hésitez pas à mettre une étoile si ce projet vous a été utile !
