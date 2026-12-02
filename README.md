# Vitrine des projets numériques — MSHS Sud-Est

Page d’accueil des projets numériques développés à la [MSHS Sud-Est](https://mshs.univ-cotedazur.fr/), destinée à être publiée sur

`https://mshs-sud-est.gitpages.huma-num.fr/`

## Aperçu local

```bash
cd public
python3 -m http.server 8080
```

Puis ouvrir http://localhost:8080

## Publication sur GitLab Pages (Huma-Num)

Le site est déjà dans le dossier `public/`. Le fichier `.gitlab-ci.yml` le publie à chaque poussée sur la branche par défaut.

Pour que l’adresse soit la racine du groupe (`https://mshs-sud-est.gitpages.huma-num.fr/`) et non `…/nom-du-projet/` :

1. Dans le groupe GitLab `mshs-sud-est`, le projet du site de groupe doit s’appeler `mshs-sud-est.gitlab.io`.
2. Visibilité du projet : publique.
3. Déployer → Pages → accès **Everyone**, et décocher **Use unique domain** (sinon l’adresse devient un sous-domaine avec un suffixe).
4. Pousser ce dépôt sur ce projet. Le pipeline `pages` publie le dossier `public/`.

Si le projet porte un autre nom, le site sera disponible à `https://mshs-sud-est.gitpages.huma-num.fr/<slug>/`.

## Projets

| Projet | Thème | Adresse |
| --- | --- | --- |
| Dialogues sur le théâtre | Archives | https://xiaoouwang.github.io/theatre_rabanel/ |
| Heurist — Correspondances de l’Ubaye | Données | https://heurist.huma-num.fr/test_xiaoou_arnaud/web/54/48 |
| Incognito | Confidentialité | https://mshs-sud-est.gitpages.huma-num.fr/incognito/ |
| Multimodal LSL Explorer | Visualisation | https://xiaoouwang.github.io/LSLDisplayer/ |
| PDF Splitter | Documents | https://xiaoouwang.github.io/pdfsplitter/ |
| Albert OCR | Documents | https://mshs-sud-est.gitpages.huma-num.fr/albert-ocr/ |
| OCRrecto | Documents | https://mshs-sud-est.gitpages.huma-num.fr/ocrrecto/ |
| Albert Translate | Traduction | https://mshs-sud-est.gitpages.huma-num.fr/albert-translate/ |
| Albert Speech-to-text | Audio | https://mshs-sud-est.gitpages.huma-num.fr/albert-speech2text/ |
| Verbatim | Audio | https://mshs-sud-est.gitpages.huma-num.fr/verbatim/ |

Pour en ajouter un : une carte dans `public/index.html` (`data-theme` égal à l’un des filtres), une vignette dans `public/img/`, et si besoin un bouton de filtre.
