# 🚀 Deploy para Produção - EuTeAmo

## 📋 Checklist de Deploy

### 1. 🔒 Configurar Variáveis de Ambiente no Vercel

**IMPORTANTE: Não commitar essas variáveis no código!**

```bash
# No painel do Vercel, adicionar essas variáveis:

ASAAS_API_KEY="$aact_prod_000MzkwODA2MWY2OGM3MWRlMDU2NWM3MzJlNzZmNGZhZGY6OmE4MDgwZGY1LWQ3YzYtNGMyNS1iNjAwLTUxYTBkMmE4ODUwMDo6JGFhY2hfNjQyZDBjM2YtYTJlNi00MzAzLWJhMTMtNmI0M2I5NWQ0MDY2"

ASAAS_WEBHOOK_SECRET="webhook_secret_euteamo_2024"

DATABASE_URL="file:./dev.db"

NEXT_PUBLIC_BASE_URL="https://euteamo.vercel.app"
```

### 2. 🌐 Comandos de Deploy

```bash
# 1. Instalar Vercel CLI (se não tiver)
npm i -g vercel

# 2. Login no Vercel
vercel login

# 3. Deploy inicial
vercel

# 4. Deploy para produção
vercel --prod
```

### 3. ⚙️ Configurar Webhook no Asaas

Após o deploy, configurar no painel do Asaas:

**URL do Webhook:** `https://euteamo.vercel.app/api/webhook/asaas`

**Eventos:**
- PAYMENT_RECEIVED
- PAYMENT_CONFIRMED

### 4. 🔗 URLs da Aplicação

- **Produção:** https://euteamo.vercel.app
- **Preview:** https://euteamo-git-main.vercel.app
- **Admin Vercel:** https://vercel.com/dashboard

### 5. 🧪 Teste em Produção

1. Criar um site teste
2. Fazer pagamento PIX de R$ 14,90
3. Verificar se o site foi publicado automaticamente
4. Testar compartilhamento

### 6. 📊 Monitoramento

- **Logs:** Vercel Dashboard → Functions
- **Pagamentos:** Painel Asaas
- **Database:** Prisma Studio (local)

### 7. 🔄 Atualizações Futuras

```bash
# Deploy de mudanças
git add .
git commit -m "feat: nova funcionalidade"
git push origin main
vercel --prod
```

## ⚠️ Segurança

- ✅ Chaves da API só no Vercel Environment Variables
- ✅ Webhook URL HTTPS obrigatório
- ✅ Validação de dados em todas APIs
- ✅ Logs sem informações sensíveis

## 🎯 Performance

- ✅ Next.js otimizado para Vercel
- ✅ Imagens otimizadas
- ✅ API Routes com cache
- ✅ Static Generation onde possível
