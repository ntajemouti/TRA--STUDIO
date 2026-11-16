# 🎬 TRA Studio — Site officiel

Site vitrine et de réservation de **TRA Studio** (Témara, Maroc) : présentation des prestations
(Podcast, Shooting photo/vidéo, Contenu réseaux sociaux, Branding, Clips), reels clients,
et réservation envoyée sous forme de message WhatsApp pré-rempli.

Il n'y a pas d'espace administrateur ni de serveur : les préférences (thème, langue)
restent dans le navigateur du visiteur.

---

## 🚀 Lancement local

Prérequis : [Node.js](https://nodejs.org/) 20 ou plus.

```bash
npm install
npm run dev      # site local sur http://localhost:3000
npm run build    # fichiers de production dans dist/
```

---

## 🌐 Hébergement (Cloudflare)

Le site est servi par un Worker Cloudflare dédié nommé `tra-studio` (fichier `wrangler.jsonc`).

- Chaque push sur `main` lance `.github/workflows/deploy-cloudflare.yml`, qui compile le site
  et le publie sur Cloudflare.
- Le workflow utilise deux secrets du dépôt : `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`.
- `worker/index.js` ne s'exécute que pour `/videos/*` et `/reels/*`, afin de servir les vidéos
  par morceaux (nécessaire pour Safari / iPhone).
- Cloudflare limite chaque fichier à **25 Mo** : toute nouvelle vidéo doit être compressée
  sous cette taille (le workflow échoue sinon).

---

## 🛠️ Technologies
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Cloudflare Workers (fichiers statiques)

---
© TRA Studio Témara. Tous droits réservés.
