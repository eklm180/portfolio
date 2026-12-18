# Portfolio — Web Developer

Portfolio personnel en **HTML, CSS et JavaScript**, sans framework ni étape de compilation.
Thème sombre noir et violet, responsive (PC, tablette, mobile), animations optimisées.

---

## 1. Structure du projet

```
portfolio/
├── index.html                  Page principale (accueil, à propos, compétences, projets, contact)
├── 404.html                    Page d'erreur personnalisée
├── robots.txt                  Consignes pour les moteurs de recherche
├── vercel.json                 Configuration Vercel (cache et en-têtes de sécurité)
├── .gitignore
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css           Tous les styles du portfolio
│   ├── js/
│   │   ├── config.js           ← VOS INFORMATIONS (seul fichier à modifier)
│   │   └── main.js             Rendu des sections et animations
│   └── img/
│       ├── favicon.svg
│       └── previews/           Aperçus des projets (SVG)
│           ├── vitrine.svg
│           ├── landing.svg
│           ├── dashboard.svg
│           └── discord.svg
└── demos/                      Projets de démonstration (fonctionnels, contenus fictifs)
    ├── demo.css                Bandeau « Projet de démonstration » commun
    ├── site-vitrine.html
    ├── landing.html
    ├── dashboard.html
    └── discord-community.html
```

---

## 2. Personnaliser le portfolio

### a) Vos informations : `assets/js/config.js`

Remplacez chaque valeur entre crochets :

```js
pseudo: "[TON PSEUDO]",          // ex. "Nova"
contact: {
  discord: "[TON DISCORD]",      // votre nom d'utilisateur Discord, ex. "nova.dev"
  github:  "[TON GITHUB]",       // nom d'utilisateur seul, ex. "nova-dev" (pas l'URL)
  email:   "[TON EMAIL]",        // ex. "nova@exemple.com"
},
```

Tant qu'une valeur reste entre crochets ou vide, **aucun lien n'est généré** pour elle :
la carte de contact affiche « À renseigner dans config.js ».

- **Discord** : affiché avec un bouton « copier » (un pseudo Discord ne correspond pas à une URL publique).
- **GitHub** : lien automatique vers `https://github.com/<votre-pseudo>`.
- **Email** : lien `mailto:` + bouton « copier ».

### b) Le référencement (SEO) : `index.html`

Dans la balise `<head>`, remplacez aussi `[TON PSEUDO]` dans `<title>` et les balises `meta`
(le script les met à jour, mais les moteurs de recherche et les aperçus Discord lisent d'abord le HTML brut).

### c) Les compétences

Chaque compétence possède un champ `level`, **vide par défaut** (`null`) : aucun niveau n'est affiché
tant que vous ne l'avez pas choisi. Valeurs possibles :

```js
{ name: "React", icon: "grid", level: "intermediaire", description: "..." }
// level : null | "debutant" | "intermediaire" | "avance"
```

Ajoutez, supprimez ou réordonnez les compétences librement. Icônes disponibles :
`code`, `layers`, `braces`, `type`, `grid`, `server`, `devices`, `git`.

### d) Les projets

Les 4 projets fournis sont des **projets de démonstration** : ils affichent un badge
« Projet de démonstration » et chaque page porte un bandeau précisant que son contenu est fictif.

Pour ajouter un **vrai projet** :

```js
{
  title: "Mon vrai projet",
  description: "Ce que fait le projet.",
  tech: ["React", "Node.js"],
  preview: "assets/img/previews/mon-projet.png",   // capture d'écran 1280×800 conseillée
  url: "https://mon-projet.vercel.app",             // lien réel
  sourceUrl: "https://github.com/moi/mon-projet",   // optionnel ("" pour masquer le bouton)
  demo: false,                                      // pas de badge « démonstration »
}
```

### e) Le texte « À propos »

Les paragraphes et les trois valeurs se trouvent dans `about` de `config.js`.
Relisez-les et adaptez-les pour qu'ils correspondent exactement à votre parcours.

---

## 3. Lancer le site en local

**Option 1 — le plus simple :** double-cliquez sur `index.html`. Le site fonctionne directement
dans le navigateur (aucune dépendance).

**Option 2 — serveur local (recommandé, comportement identique à la mise en ligne) :**

```bash
# Avec Node.js
npx serve .

# ou avec Python
python -m http.server 8000
```

Puis ouvrez `http://localhost:3000` (serve) ou `http://localhost:8000` (Python).

**Option 3 — VS Code :** installez l'extension *Live Server*, clic droit sur `index.html` → *Open with Live Server*.

---

## 4. Mettre en ligne gratuitement avec Vercel

### Méthode A — via GitHub (recommandée, mises à jour automatiques)

1. Créez un compte gratuit sur **vercel.com** (connexion avec GitHub conseillée).
2. Créez un nouveau dépôt sur GitHub, par exemple `portfolio`.
3. Envoyez le projet sur ce dépôt :
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Premier commit : portfolio"
   git branch -M main
   git remote add origin https://github.com/<votre-pseudo>/portfolio.git
   git push -u origin main
   ```
4. Sur Vercel : **Add New… → Project**, puis **Import** sur votre dépôt `portfolio`.
5. Réglages :
   - **Framework Preset** : `Other`
   - **Build Command** : laisser vide
   - **Output Directory** : laisser vide (racine du projet)
6. Cliquez sur **Deploy**. Après quelques secondes, le site est en ligne à une adresse du type
   `https://portfolio-xxxx.vercel.app`.

Chaque `git push` sur `main` redéploie ensuite le site automatiquement.

### Méthode B — en ligne de commande, sans GitHub

```bash
npm install -g vercel
cd portfolio
vercel          # première mise en ligne (aperçu) : répondez aux questions, acceptez les valeurs par défaut
vercel --prod   # publication en production
```

### Après la mise en ligne

- **Nom de l'adresse** : dans Vercel → *Settings → Domains*, vous pouvez choisir un sous-domaine
  `.vercel.app` plus lisible (ex. `nova-dev.vercel.app`) ou relier votre propre nom de domaine.
- **SEO** : une fois l'adresse définitive connue, vous pouvez ajouter dans le `<head>` de `index.html` :
  ```html
  <link rel="canonical" href="https://votre-adresse.vercel.app/" />
  <meta property="og:url" content="https://votre-adresse.vercel.app/" />
  ```

---

## 5. Points techniques

- **Aucune dépendance** : HTML, CSS et JavaScript natifs ; seules les polices viennent de Google Fonts.
- **Performance** : animation de fond en Canvas mise en pause hors écran et quand l'onglet est masqué,
  images en SVG légers chargées en différé (`loading="lazy"`), défilement géré avec `requestAnimationFrame`.
- **Accessibilité** : HTML sémantique, lien d'évitement, navigation au clavier, focus visibles,
  respect de `prefers-reduced-motion` (animations désactivées si l'utilisateur le demande).
- **SEO** : balises `title`, `description`, Open Graph, `robots.txt` ; les démos sont en `noindex`.
- **Sécurité** : le contenu de `config.js` est échappé avant affichage ; liens externes en `rel="noopener"`.
