# PRÉSIDENT RDC 🇨🇩

Jeu de simulation politique et de gouvernance de la République démocratique du Congo.

## État du projet

Version de démarrage **0.1** : tableau de bord présidentiel interactif, décisions gouvernementales de démonstration et interface adaptée aux mobiles.

> Les chiffres et décisions affichés sont des données fictives de démonstration. La carte est une maquette visuelle, pas encore une carte géographique interactive. La scène 3D et le moteur complet de simulation restent à développer.

## Technologies

- React + TypeScript
- Vite
- Three.js (base technique installée pour les prochaines scènes 3D)
- GitHub Actions + GitHub Pages

## Lancer en local

```bash
npm install
npm run dev
```

## Construire

```bash
npm run build
```

## Déploiement

Le workflow .github/workflows/deploy.yml construit le projet à chaque push sur main et tente de le publier sur GitHub Pages.

Dans GitHub, ouvrir **Settings → Pages**, puis choisir **GitHub Actions** comme source si GitHub le demande.

URL attendue du site : https://meysmpoyi.github.io/president-rdc/

## Principes produit

- Mobile-first et léger pour les téléphones Android d’entrée de gamme.
- Interface française en première version.
- Simulation fictive, sans affiliation à une institution publique.
- Développement progressif : institutions, économie, provinces, diplomatie, puis scènes 3D.
