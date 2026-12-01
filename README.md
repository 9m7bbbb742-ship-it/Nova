# Maison Nova — boutique en ligne (site statique)

Site 100 % statique : HTML, CSS et JavaScript, sans build ni dépendance.

## Structure

```
maison-nova/
├── public/            ← le site (c'est ce dossier qui est publié)
│   ├── index.html     Accueil
│   ├── shop.html      Boutique (filtres catégorie, budget, tri, recherche)
│   ├── cart.html      Panier + paiement (démo)
│   ├── track.html     Suivi de commande
│   └── assets/        style.css, app.js (catalogue de produits dedans)
├── wrangler.jsonc     Config Cloudflare Workers (sert le dossier public/)
└── README.md
```

## Déposer sur GitHub

1. Créez un dépôt vide sur GitHub (ex. `maison-nova`).
2. Dézippez ce projet, puis dans le dossier :
   ```bash
   git init
   git add .
   git commit -m "Premier commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/maison-nova.git
   git push -u origin main
   ```
   (Ou glissez-déposez les fichiers via « Add file → Upload files » sur GitHub.)

## Publier sur Cloudflare

**Workers (comme votre site actuel en `workers.dev`)**
Dashboard Cloudflare → *Workers & Pages* → *Create* → *Import a repository* → choisissez le dépôt.
Build command : *(vide)* · Deploy command : `npx wrangler deploy`.
Le fichier `wrangler.jsonc` indique déjà de publier `public/`.

**Pages (alternative)**
*Workers & Pages* → *Create* → *Pages* → *Connect to Git* → dépôt.
Framework : *None* · Build command : *(vide)* · Output directory : `public`.

## Personnaliser

- **Nom / marque** : cherchez « Maison Nova » dans les 4 fichiers `.html`.
- **Produits, prix, catégories** : tableau `PRODUCTS` en haut de `public/assets/app.js`.
- **Couleurs** : variables `:root` en haut de `public/assets/style.css`.
- **Livraison gratuite / taxes** : constantes `FREE_SHIPPING`, `SHIPPING_FEE`, `TAX_RATE` dans `app.js`.
- **Courriel de contact** : remplacez `hello@maisonnova.example`.

## Important : paiement et suivi

Le panier et le suivi fonctionnent dans le navigateur du client (`localStorage`).
Le paiement est une **démonstration** : aucune carte n'est traitée.
Pour vendre pour de vrai, branchez Stripe Checkout ou PayPal, et un petit
backend (Cloudflare Worker + D1/KV) pour enregistrer les commandes et le suivi.
