# Thème visuel AgriSmart

Cette page rassemble les valeurs à reprendre pour garder une interface cohérente. Les couleurs principales sont définies dans `apps/web/src/index.css`.

## Couleurs

La répartition suit la règle 60/30/10 :

| Part | Usage | Valeur |
| --- | --- | --- |
| 60 % | Fonds clairs et espaces de lecture | `#FFFFFF`, `#F6F7F2`, `#EDF2E8` |
| 30 % | Couleur agricole, navigation et actions principales | Vert forêt `#1F4D36` |
| 10 % | Accents, repères et détails qui attirent l’œil | Vert citron `#C6F26B` |

Valeurs complémentaires :

| Élément | Valeur |
| --- | --- |
| Texte principal | `#161616` |
| Texte secondaire | `#4B5563` |
| Vert au survol | `#286344` |
| Texte sur fond vert | `#FFFFFF` |
| Bordure principale | `rgba(31, 77, 54, 0.24)` |
| Fond vert léger | `rgba(31, 77, 54, 0.08)` |
| Ombre verte | `rgba(31, 77, 54, 0.20)` |

Utiliser le vert forêt pour les boutons principaux, les liens actifs et les repères importants. Le texte de ces éléments reste blanc. Garder le texte foncé sur les fonds blancs ou clairs. Le vert citron sert d’accent, pas de fond pour de longues zones.

## Bordures

- Épaisseur standard : `1px`
- Champ ou bouton neutre : `1px solid rgba(22, 22, 22, 0.10)`
- Élément associé au thème : `1px solid rgba(31, 77, 54, 0.24)`
- Carte vitrée : `1px solid rgba(255, 255, 255, 0.65)`
- Focus : bordure principale avec un anneau de `3px` en `rgba(31, 77, 54, 0.08)`

## Rayons

| Élément | Rayon |
| --- | --- |
| Cartes principales | `20px` |
| Grands panneaux illustrés | `28px` |
| Modales | `16px` |
| Champs et boutons standards | `12px` |
| Petits contrôles | `8px` |
| Pastilles et boutons arrondis | `9999px` (`rounded-full`) |

Dans les classes Tailwind, les valeurs courantes sont `rounded-[20px]`, `rounded-[28px]`, `rounded-2xl`, `rounded-xl`, `rounded-lg` et `rounded-full`.

## Espacements

La base est de `4px`. Les classes Tailwind d’espacement utilisent des multiples de cette valeur.

| Classe | Valeur | Usage courant |
| --- | --- | --- |
| `p-2` / `gap-2` | `8px` | Petits contrôles et icônes |
| `p-3` / `gap-3` | `12px` | Champs compacts |
| `p-4` / `gap-4` | `16px` | Espacement standard entre éléments |
| `p-5` / `gap-5` | `20px` | Cartes et groupes de champs |
| `p-6` / `gap-6` | `24px` | Sections plus aérées |
| `p-8` / `gap-8` | `32px` | Séparation de blocs importants |

Pour les pages d’administration, prévoir généralement `16px` de marge horizontale sur mobile et `24px` à partir du format tablette. Utiliser `16px` entre les cartes et `12px` à `20px` entre les champs d’un formulaire.

## Surfaces vitrées

Les cartes et panneaux transparents gardent un fond blanc, une bordure claire et une ombre légère :

- Carte : fond `rgba(255, 255, 255, 0.62)`, bordure `rgba(255, 255, 255, 0.65)`, flou `20px`
- Panneau : fond `rgba(255, 255, 255, 0.66)`, bordure `rgba(255, 255, 255, 0.68)`, flou `22px`
- Modale : fond `rgba(255, 255, 255, 0.82)`, bordure `rgba(255, 255, 255, 0.78)`, flou `24px`
- Champ vitré : fond `rgba(255, 255, 255, 0.58)`, bordure `rgba(22, 22, 22, 0.10)`, flou `12px`

Les surfaces vitrées sont définies par les classes `.glass-card`, `.glass-panel`, `.glass-modal` et `.glass-input` dans `index.css`.
