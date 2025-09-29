#!/bin/bash

echo "🚀 CONFIGURANDO VPS PARA RUBELL.COM.BR"
echo "=========================================="

# Atualizar sistema
echo "📦 Atualizando sistema..."
apt update && apt upgrade -y

# Instalar dependências
echo "🔧 Instalando dependências..."
apt install -y curl wget git nginx certbot python3-certbot-nginx

# Instalar Node.js 18
echo "📱 Instalando Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Verificar instalações
echo "✅ Verificando instalações..."
node --version
npm --version
nginx -v

# Instalar PM2
echo "⚡ Instalando PM2..."
npm install -g pm2

# Criar usuário para aplicação
echo "👤 Criando usuário rubell..."
useradd -m -s /bin/bash rubell
usermod -aG sudo rubell

# Criar diretório da aplicação
echo "📁 Criando estrutura de pastas..."
mkdir -p /var/www/rubell
chown -R rubell:rubell /var/www/rubell

# Configurar Nginx
echo "🌐 Configurando Nginx..."
cat > /etc/nginx/sites-available/rubell << 'EOF'
server {
    listen 80;
    server_name rubell.com.br www.rubell.com.br;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Ativar site
ln -sf /etc/nginx/sites-available/rubell /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Testar configuração Nginx
nginx -t

# Reiniciar Nginx
systemctl restart nginx
systemctl enable nginx

# Configurar firewall
echo "🔒 Configurando firewall..."
ufw allow 22
ufw allow 80  
ufw allow 443
ufw --force enable

echo "🎉 CONFIGURAÇÃO INICIAL COMPLETA!"
echo "=========================================="
echo "✅ Node.js instalado"
echo "✅ PM2 instalado" 
echo "✅ Nginx configurado"
echo "✅ Firewall configurado"
echo "✅ Usuário 'rubell' criado"
echo ""
echo "🔗 Próximos passos:"
echo "1. Configurar DNS (A record para 72.60.159.96)"
echo "2. Aguardar propagação DNS (1-24h)"
echo "3. Instalar SSL com Let's Encrypt"
echo "4. Deploy da aplicação"
echo ""
echo "🌐 Teste: curl -I http://72.60.159.96"
