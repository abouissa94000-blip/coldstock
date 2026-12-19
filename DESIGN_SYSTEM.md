# Design system ColdStock

Règles graphiques de l'appli ColdStock by Misu (validées le 19/12/2026).
Tout nouvel écran ou composant les respecte. Les styles vivent dans `index.html`
(bloc `<style>`). Le dernier bloc, « Design system ColdStock », centralise les jetons
et l'harmonisation : on le complète, on ne crée pas un deuxième système.

## Charte (ne pas changer sans accord)

| Rôle | Couleur | Usage |
|---|---|---|
| Fond (60 %) | `--bg` blanc | Fonds de page |
| Surfaces (30 %) | `--surface` blanc, `--sunk` #f2f4f7 | Cartes, rails de filtres, champs secondaires |
| Action (10 %) | `--brand` bleu nuit #1b2a41 | Bouton principal, onglet ou filtre actif |
| Marque Misu | #a50d09 | Bandeau, trait sous les titres de gamme, bouton « + » de la barre |
| Alerte | `--alert` #d6261f | Rupture, manque, « Non reçu », suppression |
| WhatsApp | #1f8f4e | Uniquement les boutons WhatsApp |
| Aide | `--accent` #e09a1a | Trait jaune à gauche des phrases d'aide (`.hyp`) |
| Texte secondaire | `--muted` #5d6878 | Gris légèrement bleuté |

Mode sombre : fonds teintés (#171112, #221a1b), jamais de noir pur. Le rouge y remplace
le bleu nuit pour l'action ; « Disponible » reste en couleur de texte, pas en rouge.

## Jetons

- Espacements : `--sp-1` 4 · `--sp-2` 8 · `--sp-3` 12 · `--sp-4` 16 · `--sp-5` 24 · `--sp-6` 32 px.
- Rayons : `--r-sm` 8 (badges, petits boutons) · `--r-md` 12 (boutons, champs, fiches) · `--r-lg` 16 (cartes, panneaux).
- Ombres : `--shadow-1` (cartes, éléments posés) · `--shadow-2` (barres flottantes, menus, messages).
- Mouvement : `--t-fast` .15s, `--t-med` .22s, courbe `--ease`. Toujours sous `prefers-reduced-motion: no-preference`.

## Typographie

- Titres : Barlow Condensed 700, majuscules, interligne 1.1. Titre de page `h2` = `clamp(20px, 5.6vw, 24px)`.
- Titre de gamme : 20 px, souligné du trait rouge Misu, largeur du texte seulement.
- Texte courant : Barlow 400/500, 16 px, interligne 1.4. Gras réservé aux quantités et noms.
- Chiffres : `font-variant-numeric: tabular-nums`, alignés à droite dans les tableaux.
- Libellés et boutons en casse de phrase (« Valider », pas « VALIDER »).

## Composants

- **Bouton principal** `.btn-main` / `.btn-ok.is-ok` : bleu nuit plein. Un seul par carte ou par écran.
- **Bouton secondaire** `.btn-ghost`, `.btn-edit`, `.mline .btn-ok:not(.is-ok)` : fond gris ou contour.
- **Destructif** `.btn-danger` : rouge doux, placé à l'écart des actions principales, avec confirmation.
- **Stepper** − / + (`button.sq`) : gris neutre ; seule la validation est pleine.
- **Rail segmenté** `.seg`, `.chips.fam` : rail `--sunk`, actif bleu nuit. Sélecteur secondaire (`.unit`) : actif blanc en relief.
- **Carte** `.card` : surface blanche, bordure 1 px `--line`, `--r-lg`, `--shadow-1`. Pas de carte dans une carte : le bloc gamme est un groupe transparent, chaque référence (`.frow`, `.mrow`) est une carte.
- **Champ** : bordure 1,5 px, label au-dessus, focus bleu nuit avec halo.
- **Badge** `.pill`, `.spill` : 13 px, `--r-sm`.
- **Message** `.toast` : bleu nuit, apparition courte vers le haut.
- **Panneaux** `.pc-sheet`, menu `.hm-menu` : `--shadow-2`, ouverture douce.
- **Barre du bas** : onglet actif = pastille douce derrière l'icône + texte gras ; bouton « + » rouge Misu.

## Créer un nouveau composant

1. Réutiliser une classe existante avant d'en créer une.
2. N'utiliser que les jetons ci-dessus (pas de couleur ni d'espacement en dur).
3. Prévoir le mode sombre (variables) et une zone tactile d'au moins 44 px.
4. Faire une capture avant / après et la faire valider avant de publier.
5. Ne jamais toucher aux données de stock lors d'une mise à jour d'interface ; changer `CACHE` dans `sw.js` à chaque publication.
