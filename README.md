# 💕 Meu Site do Amor

Um projeto Next.js para criar sites românticos personalizados para casais, com integração de pagamento via Asaas.

## 🎯 Funcionalidades

- **Landing Page**: Página inicial atrativa explicando o produto
- **Formulário de Criação**: Upload de imagem, texto romântico, música e dados do casal
- **Pré-visualização**: Preview em tempo real do site antes do pagamento
- **Páginas Românticas**: Sites únicos com animações, contador de dias e música
- **Pagamento Integrado**: Checkout via Asaas (PIX, cartão, boleto)
- **Publicação Automática**: Sites vão ao ar após confirmação de pagamento

## 🚀 Tecnologias

- **Next.js 14** - Framework React com SSG/SSR
- **TypeScript** - Type safety
- **TailwindCSS** - Styling rápido e responsivo
- **Framer Motion** - Animações suaves
- **Prisma** - ORM para banco de dados
- **SQLite** - Banco de dados local (facilmente migrado para PostgreSQL)
- **Asaas API** - Gateway de pagamento brasileiro
- **React Hook Form** - Formulários performáticos
- **React Dropzone** - Upload de imagens

## 📋 Configuração

### 1. Instalação

```bash
npm install
```

### 2. Configuração do Banco

```bash
# Gerar o client Prisma
npx prisma generate

# Criar/migrar banco de dados
npx prisma db push

# (Opcional) Abrir Prisma Studio
npx prisma studio
```

### 3. Variáveis de Ambiente

Copie o arquivo `env.example` para `.env.local`:

```bash
cp env.example .env.local
```

Configure as variáveis:

```env
# Database
DATABASE_URL="file:./dev.db"

# Asaas API (Sandbox para testes)
ASAAS_API_KEY="your_asaas_api_key_here"
ASAAS_WEBHOOK_SECRET="your_webhook_secret_here"

# Cloudinary (para upload de imagens em produção)
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key" 
CLOUDINARY_API_SECRET="your_api_secret"
```

### 4. Executar em Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 🎨 Estrutura do Projeto

```
├── pages/
│   ├── index.tsx         # Landing page
│   ├── criar.tsx         # Formulário de criação
│   ├── preview.tsx       # Pré-visualização
│   ├── [slug].tsx        # Página final do casal
│   └── api/
│       ├── create-site.ts    # Criar site no banco
│       ├── checkout.ts       # Integração Asaas checkout
│       ├── publish.ts        # Publicar site após pagamento
│       └── webhook/
│           └── asaas.ts      # Webhook Asaas
├── components/
│   └── HeartAnimation.tsx    # Componente de animação
├── lib/
│   └── prisma.ts            # Cliente Prisma
├── utils/
│   └── asaas.ts             # Funções helper Asaas API
├── prisma/
│   └── schema.prisma        # Schema do banco
└── styles/
    └── globals.css          # Estilos globais e animações
```

## 💳 Integração Asaas

### Configuração

1. Crie uma conta no [Asaas](https://www.asaas.com)
2. Obtenha sua API Key no dashboard
3. Configure o webhook para: `https://seudominio.com/api/webhook/asaas`

### Fluxo de Pagamento

1. **Criação**: Usuário preenche formulário e vê preview
2. **Checkout**: API cria cobrança de R$ 14,90 no Asaas
3. **Pagamento**: Usuário paga via PIX/cartão/boleto
4. **Webhook**: Asaas confirma pagamento via webhook
5. **Publicação**: Site é automaticamente publicado

## 🎯 Páginas e Rotas

- `/` - Landing page
- `/criar` - Formulário de criação
- `/preview?siteId=xxx` - Pré-visualização
- `/[slug]` - Página final do casal (ex: `/joaoemaria`)

## 🔧 APIs

- `POST /api/create-site` - Criar novo site
- `POST /api/checkout` - Criar pagamento
- `POST /api/publish` - Publicar site manualmente
- `POST /api/webhook/asaas` - Webhook do Asaas
- `GET /api/site/[slug]` - Verificar disponibilidade de slug

## 🎨 Design e UX

- **Tema Romântico**: Cores rosa/vermelho com gradientes
- **Animações Suaves**: Corações flutuando, transições smooth
- **Responsivo**: Funciona perfeitamente em mobile
- **Loading States**: Feedback visual durante ações
- **Pré-visualização**: User vê resultado antes de pagar

## 📱 Mobile First

O projeto foi desenvolvido mobile-first com:
- Layout responsivo em todas as telas
- Touch-friendly (botões e áreas de clique amplas)
- Otimização de imagens
- Performance otimizada

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Conectar repositório no Vercel
# Configurar variáveis de ambiente
# Deploy automático

# Ou via CLI
npx vercel
```

### Banco em Produção

Para produção, migre para PostgreSQL:

```bash
# Instalar driver PostgreSQL
npm install pg @types/pg

# Atualizar DATABASE_URL no .env
DATABASE_URL="postgresql://user:pass@host:port/db"

# Migrar
npx prisma db push
```

## 💰 Monetização

- **Preço**: R$ 14,90 por site
- **Margem Asaas**: ~3% + R$ 0,40
- **Receita Líquida**: ~R$ 14,00 por venda
- **Custos**: Hosting (~R$ 0) + Domínio (~R$ 0)

## 🎯 Próximas Funcionalidades

- [ ] Upload real via Cloudinary
- [ ] Templates de design
- [ ] Domínio personalizado
- [ ] Galeria de fotos
- [ ] Área administrativa
- [ ] Métricas e analytics
- [ ] Sistema de cupons
- [ ] Integrações sociais

## 📄 Licença

Este projeto é privado e proprietário.

---

**Desenvolvido com ❤️ para casais apaixonados**
