# Droit du numérique — guide pédagogique

Site statique en français pour découvrir les principaux textes européens du droit du numérique : RGPD, AI Act, NIS 2, DSA, DMA, Data Act, Data Governance Act, Cyber Resilience Act, directive ePrivacy et directive DSM.

## Fonctionnalités

- Interface verte, responsive et accessible au clavier.
- Recherche insensible aux accents et filtres par type d’acte.
- Glossaire et liens vers les sources officielles sur EUR-Lex.
- Aucune dépendance, aucune compilation et aucun service requis.

## Fichiers

- `index.html` : contenu et structure du site.
- `styles.css` : presentation et adaptation aux écrans.
- `script.js` : recherche et filtrage des textes.

## Utiliser le site

Ouvrez `index.html` dans un navigateur, ou lancez un serveur local depuis ce dossier :

```sh
python3 -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## Déployer

Copiez `index.html`, `styles.css` et `script.js` à la racine de votre hébergement statique.

## Avertissement

Le contenu est pédagogique et ne constitue pas un conseil juridique. Consultez les versions officielles et à jour des textes sur EUR-Lex.
