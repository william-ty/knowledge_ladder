# Knowledge Ladder

Cartographie interactive de compétences et concepts de développement — du cycle de vie logiciel (conception → production) aux patterns transversaux (Event bus, validation/schema, etc.).

## Stack

- **Frontend** : React + Vite + TypeScript
- **Backend** : Node.js HTTP natif (sans Express)
- **Données** : JSON fichier (`data/ladder.json`) avec écriture atomique et backups

## Démarrage local

```bash
# Installer les dépendances
npm install

# Copier la config env
cp .env.example .env
# Éditer ADMIN_SECRET dans .env

# Lancer dev (API :3000 + Vite :5173)
npm run dev
```

- Vue publique : http://localhost:5173
- Admin : http://localhost:5173/admin

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur API + client Vite en parallèle |
| `npm run build` | Build production du client |
| `npm start` | Serveur Node (API + static) — après `npm run build` |

## Admin

Accès : `/admin` — authentification par mot de passe (`ADMIN_SECRET`).

Fonctionnalités :
- CRUD skills (compétences par phase × couche)
- CRUD concepts (patterns transversaux, échelle verticale)
- Sync automatique des relations skill ↔ concept
- Backup JSON horodaté à chaque modification (`data/backups/`)

## Structure des données

```
phases[]   → Conception, Développement, Pipelines IA, Production
layers[]   → Frontend, Backend, Données, Infra, Sécurité, Qualité, IA/ML
skills[]   → intersection phase × couche
concepts[] → patterns transversaux (order, category)
```

## Déploiement VPS

1. Cloner le repo sur le VPS
2. `npm install && npm run build`
3. Créer `.env` avec `ADMIN_SECRET` fort et `PORT=3000`
4. S'assurer que `data/` est sur un volume persistant
5. Lancer avec systemd ou pm2 : `npm start`
6. Reverse proxy Nginx/Caddy → HTTPS

Exemple Caddy :

```
ton-domaine.fr {
  reverse_proxy localhost:3000
}
```

## Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `PORT` | Port du serveur | `3000` |
| `ADMIN_SECRET` | Mot de passe admin | `dev-secret-change-me` |

## Licence

MIT
