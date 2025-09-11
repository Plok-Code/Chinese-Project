# ==============================================================================
# Etape 1: Base avec code et dépendances
# ==============================================================================
FROM node:18-alpine AS base
WORKDIR /app

# Copier les fichiers de configuration du monorepo
COPY package*.json ./
COPY turbo.json ./
COPY apps/web/package*.json ./apps/web/
COPY packages/content/package*.json ./packages/content/

# Installer TOUTES les dépendances du monorepo
RUN npm install

# Copier le reste du code
COPY . .

# ==============================================================================
# Etape 2: Build de l'application 'web'
# ==============================================================================
FROM base AS builder
WORKDIR /app

# Réutiliser le contexte de l'étape précédente
COPY --from=base /app .

# Construire uniquement l'application 'web'
RUN npx turbo run build --filter=@mandarin-trainer/web

# ==============================================================================
# Etape 3: Production (CORRIGÉ)
# ==============================================================================
FROM node:18-alpine AS runner
WORKDIR /app

# Créer un utilisateur non-root pour la sécurité
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copier les fichiers de production optimisés
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

# Changer le propriétaire des fichiers
RUN chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3000
ENV PORT 3000

# Définir le répertoire de travail sur le répertoire où se trouve server.js
WORKDIR /app/apps/web
CMD ["node", "server.js"]