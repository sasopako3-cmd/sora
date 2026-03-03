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
1. Créez un dépôt **Privé** sur GitHub : `https://github.com/SAAD-Nahri/norqoch.git`.
2. Sur votre ordinateur local, initialisez git (si ce n'est pas fait) et envoyez le code :
   ```bash
   git add .
   git commit -m "Site complet prêt pour le déploiement avec photos et base de données"
   git remote add origin https://github.com/SAAD-Nahri/norqoch.git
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
git clone https://github.com/SAAD-Nahri/norqoch.git nour-coches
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

## 🌐 Lier votre Nom de Domaine (Nginx Reverse Proxy)

Pour voir votre site via `votre-domaine.com` au lieu de `votre-ip:3001`, vous devez configurer **Nginx**.

### 1. Pointer le domaine vers le VPS
Dans votre interface Hostinger (ou autre registraire) :
- Allez dans la zone **DNS**.
- Créez un enregistrement **A** : `Host: @`, `Value: VOTRE_IP_VPS`.
- Créez un enregistrement **CNAME** : `Host: www`, `Value: @`.

### 2. Installer et Configurer Nginx sur le VPS
Tapez ces commandes sur votre serveur :
```bash
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/nour-coches
```

**Copiez et collez cette configuration (remplacez par votre domaine) :**
```nginx
server {
    listen 80;
    server_name votre-domaine.com www.votre-domaine.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**Activez la configuration :**
```bash
sudo ln -s /etc/nginx/sites-available/nour-coches /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 3. Sécuriser avec SSL (HTTPS Gratuit)
Pour avoir le petit cadenas vert :
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
```

---

## ⚙️ Configuration Importante
- **Base de données :** Le fichier `backend/db.json` est inclus dans le dépôt pour ce premier déploiement afin de ne perdre aucune voiture enregistrée.
- **Uploads :** Le dossier `public/uploads` est également inclus pour que toutes les photos soient présentes dès l'ouverture du site.
- **Accès Admin :** Disponible sur `votre-domaine.com/admin`.

---
*Prêt pour la mise en ligne ! 🚗💨*
