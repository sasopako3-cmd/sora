# 🚀 Guide de Déploiement — Nour Coches

Ce document contient les instructions étape par étape pour déployer le site web sur votre **VPS Hostinger** via **GitHub**.

## 1. Structure du Projet
- **`backend/`** : Serveur API et base de données JSON (`db.json`).
- **`dist/`** : Dossier généré après le build (le site optimisé).
- **`public/uploads/`** : Dossier où sont stockées les images téléchargées.

---

## 🚀 Déploiement Hostinger VPS + GitHub (Méthode Recommandée)

Cette méthode est la plus simple ("Easy Path") car elle permet de mettre à jour votre site avec un simple `git pull`.

### Étape 1 : Préparation sur GitHub
1. Créez un dépôt **Privé** sur GitHub (par exemple : `nour-coches-site`).
2. Sur votre ordinateur local, initialisez git et envoyez le code :
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Ready for VIP deployment"
   git remote add origin https://github.com/VOTRE_NOM/NOM_DEPOT.git
   git push -u origin main
   ```

### Étape 2 : Configuration du VPS Hostinger (SSH)
Connectez-vous à votre VPS via SSH et suivez ces commandes :

**A. Installation de l'environnement (Si pas encore fait) :**
```bash
sudo apt update
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

**B. Récupération du site :**
```bash
cd /var/www
# Remplacez par l'URL de votre dépôt
git clone https://github.com/VOTRE_NOM/NOM_DEPOT.git nour-coches
cd nour-coches

# Installation des dépendances et Build
npm install
npm run build
```

**C. Lancement permanent avec PM2 :**
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

### Étape 3 : Comment mettre à jour le site plus tard ?
Dès que vous faites une modification sur votre ordinateur :
1. **Sur votre PC :** `git add .`, `git commit -m "update car"`, `git push`
2. **Sur votre VPS :**
   ```bash
   cd /var/www/nour-coches
   git pull
   npm run build  # Re-génère le site web si vous avez changé le look
   pm2 restart nour-coches
   ```

---

## ⚙️ Configuration Importante
- **Base de données :** Le fichier `backend/db.json` est ignoré par git après le premier déploiement pour protéger vos données réelles.
- **Uploads :** Le dossier `public/uploads` est ignoré par git pour que les photos des voitures sur le serveur ne soient pas effacées.
- **Accès Admin :** Disponible sur `votre-ip-ou-domaine/admin`.

---
*Prêt pour la mise en ligne ! 🚗💨*
