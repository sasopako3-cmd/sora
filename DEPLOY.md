# Deployment Guide: Nour Coches (Vite + Node.js)

Follow these steps to deploy your application to your **Hostinger VPS**.

## 1. Local Preparation
Before uploading to the VPS, you must build the frontend:
- Open your terminal in the project folder.
- Run: `npm run build`
- This will create a `dist` folder. **Ensure this folder is included when you upload.**

## 2. Server Setup (VPS)
Log in to your VPS via SSH and perform the following:

### Install Node.js & PM2
If not already installed:
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js (v18+)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

### Upload Files
Use SCP, FileZilla, or Git to upload your project to `/var/www/nour-coches`. 
Include:
- `backend/`
- `dist/`
- `public/`
- `package.json`
- `ecosystem.config.cjs`

### Install Production Dependencies
In your VPS project folder:
```bash
npm install --production
```

## 3. Run the Application
Start the server using PM2:
```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

## 4. Nginx Configuration (Proxy)
To make your site accessible via your domain (e.g., `nourcoches.com`), set up an Nginx reverse proxy:

```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/nour-coches
```

Paste this configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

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

Enable the site and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/nour-coches /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. Summary
- **Frontend**: Served via Express from the `dist` folder.
- **Backend API**: Running on port 3001.
- **Uploads**: Stored in `public/uploads/`.
- **Admin**: Accessible at `yourdomain.com/admin`.
