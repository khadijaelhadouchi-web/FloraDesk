# 🌿 FloraDesk – Gestion de pépinière & météo agricole

Application web Front-End en **JavaScript Vanilla** pour gérer l'inventaire d'une pépinière et consulter la météo de la ferme selon la ville choisie.

🔗 **Application en ligne :** https://floradesk-wine.vercel.app/

## 📖 Description

La pépinière FloraDesk suivait son stock sur papier, ce qui causait des erreurs de comptage, des ruptures imprévues et une difficulté à adapter l'arrosage au climat. FloraDesk digitalise cette gestion : inventaire, indicateurs clés, alertes de stock critique et météo en temps réel avec conseil d'entretien.

## ✨ Fonctionnalités

- **Tableau de bord (KPIs)** : nombre de références en stock, unités disponibles et valeur totale du stock en DH, calculés avec `filter` et `reduce`.
- **Inventaire (CRUD complet)** :
  - chargement initial depuis `assets/data/plants.json` ;
  - ajout via un formulaire validé par Regex ;
  - modification dans une modale préremplie ;
  - suppression avec confirmation.
- **Stock critique** : badge « Stock critique » sur la carte quand la quantité est ≤ 5.
- **Validation Regex** en temps réel et à la soumission : nom, nom scientifique, catégorie, exposition, quantité entière, prix positif, arrosage, URL d'image optionnelle. Messages d'erreur accessibles (`aria-invalid`, `aria-describedby`, `aria-live`).
- **Recherche, filtre et tri combinés** :
  - recherche par nom commun ou scientifique ;
  - filtre par catégorie ;
  - tri par nom (A-Z / Z-A), prix et stock (croissant / décroissant) ;
  - empty state si aucun résultat.
- **Météo de la ferme** (Open-Meteo) : température, vent, précipitations et conseil d'entretien pour une ville marocaine saisie. Loader pendant la requête et message d'erreur clair (ville introuvable, réseau coupé) grâce à `async/await` et `try/catch`.
- **Persistance** : inventaire et dernière ville météo sauvegardés dans `localStorage`.
- **Responsive & accessible** : interface adaptée mobile (375 px), tablette (768 px) et desktop (1440 px), labels associés, navigation clavier.

## 🛠️ Technologies utilisées

- HTML5 sémantique
- Tailwind CSS (CDN)
- JavaScript Vanilla (ES6+) : `map`, `filter`, `reduce`, `find`, `sort`, `fetch`, `async/await`
- API Open-Meteo (Forecast + Geocoding), sans clé API
- Font Awesome et police Manrope
- `localStorage`
- Git / GitHub, déploiement sur Vercel

## 📁 Structure du projet

```
FloraDesk/
├── index.html
├── README.md
├── screenshots/            # captures d'écran du README
└── assets/
    ├── data/
    │   └── plants.json
    └── js/
        ├── api.js          # chargement des données (JSON + localStorage)
        ├── crud.js         # ajout, modification, suppression
        ├── event.js        # événements du formulaire et de la modale
        ├── meteo.js        # widget météo (Open-Meteo)
        ├── randring.js     # rendu des cartes dans le DOM
        ├── recherche.js    # recherche, filtre, tri
        ├── script.js       # script principal
        ├── statistique.js  # KPIs
        ├── utils.js        # préremplissage du formulaire
        └── validation.js   # validation par Regex
```

## 📸 Captures d'écran

| Desktop (1440 px) | Tablette (768 px) | Mobile (375 px) |
|---|---|---|
| ![Desktop](screenshots/desktop.png) | ![Tablette](screenshots/tablette.png) | ![Mobile](screenshots/mobile.png) |

| Stock critique | Météo | Formulaire validé |
|---|---|---|
| ![Stock critique](screenshots/stock-critique.png) | ![Météo](screenshots/meteo.png) | ![Formulaire](screenshots/formulaire.png) |

## 🚀 Instructions de lancement

```bash
git clone https://github.com/<votre-compte>/floradesk.git
cd floradesk
```

Le chargement du fichier JSON utilise `fetch` : lancez le projet avec un serveur local (par exemple l'extension **Live Server** de VS Code, ou `npx serve .`) et non en double-cliquant sur `index.html`.

## ✅ Scénario de test

1. Responsive (375 / 768 / 1440 px) et navigation clavier avec `Tab`.
2. Nom vide, prix `-20` ou quantité `abc` : soumission bloquée avec message d'erreur.
3. Création de « Menthe Verte » (15 DH, stock 8), puis modification du stock à 4 : le badge « Stock critique » apparaît.
4. Suppression : annulation, puis confirmation.
5. Météo : Agadir puis Berkane ; mode Offline dans DevTools : message d'erreur sans crash.
6. Recherche « xyz123 » : empty state. Filtre par catégorie + tri par prix décroissant : ordre vérifié.
## 👤 Auteur

Projet réalisé dans le cadre de la formation (Simplonline), du 30/11/2026 au 04/12/2026.
khadija Elhadouchi