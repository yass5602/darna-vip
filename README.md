# DARNA VIP — Maquette web

Maquette interactive complète : 4 rôles, 3 démos cliquables + canvas global.

## Contenu

```
index.html               ← Hub principal (page d'accueil)
demo-client.html         ← Démo interactive Mode Client
demo-chauffeur.html      ← Démo interactive Mode Chauffeur
demo-merchant.html       ← Démo interactive Mode Établissement
maquette-canvas.html     ← Canvas zoomable avec tous les écrans + admin web

styles.css               ← Tokens de marque (couleurs, typo, composants)
components.jsx           ← Composants partagés (PhoneFrame, icônes, etc.)
client-screens.jsx       ← 12 écrans client
driver-merchant-screens.jsx  ← 5 écrans chauffeur + 5 écrans merchant
admin-and-variations.jsx ← 3 vues admin web + variations Émeraude/Ivoire
interactive-shell.jsx    ← Shell des démos (navigation, zones cliquables, mobile)
app.jsx                  ← Assemblage du canvas
design-canvas.jsx        ← Composant canvas zoomable

.design-canvas.state.json ← État persistant du canvas (réordonnancement)
```

## Déploiement sur GitHub Pages

### 1. Créer le dépôt
1. Aller sur https://github.com/new
2. Créer un dépôt public, par exemple `darna-vip`
3. Sur votre machine, dézipper ce dossier puis :

```bash
cd darna-vip-web
git init
git add .
git commit -m "Maquette Darna VIP v1"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/darna-vip.git
git push -u origin main
```

### 2. Activer GitHub Pages
1. Sur le dépôt GitHub → onglet **Settings** → **Pages** (menu latéral)
2. **Source** : Deploy from a branch
3. **Branch** : `main` / `(root)` → **Save**
4. Attendre ~1-2 minutes. L'URL sera :
   ```
   https://VOTRE-USERNAME.github.io/darna-vip/
   ```

### 3. (Optionnel) Domaine personnalisé
Dans Settings → Pages → **Custom domain**, ajouter par exemple `demo.darna-vip.dz`.
Configurer chez votre registrar un CNAME pointant vers `VOTRE-USERNAME.github.io`.

## Test local sans déploiement

Ouvrir un terminal dans le dossier et lancer un serveur statique :

```bash
# Python 3
python3 -m http.server 8000

# Ou avec Node.js
npx serve .
```

Puis ouvrir http://localhost:8000/ dans le navigateur.

> **Important** : ne pas double-cliquer directement sur `index.html` — les modules JSX nécessitent un serveur HTTP (sinon erreur CORS).

## Compatibilité

- **Bureau** : Chrome, Firefox, Safari, Edge (versions récentes)
- **Mobile** : Safari iOS, Chrome Android (responsive automatique)
- **Hors-ligne** : Une fois la page chargée, fonctionne sans connexion (sauf les fonts Google)

## Aspects techniques

- React 18 + Babel chargés via CDN unpkg
- Pas d'étape de build — le code JSX est transpilé dans le navigateur
- Pour passer en production "vraie", il faudrait précompiler le JSX (Vite, Parcel, etc.) — mais pour une démo client, le setup actuel suffit largement

## Crédit & marque

Charte graphique inspirée de Bab Dzira (navy + or, Playfair + Raleway).
Logo "D" original — pas de reprise UberEats.

---

*Darna VIP · Maquette v1 · Mai 2026*
