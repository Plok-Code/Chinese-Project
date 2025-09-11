# ==============================================================================
# Etape 1: Base avec code et dépendances
# ==============================================================================
FROM node:18-alpine AS base
WORKDIR /app

# Copier TOUT le projet
COPY . .

# Installer TOUTES les dépendances du monorepo
RUN npm install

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

# Changer le propriétaire des fichiers
USER nextjs

EXPOSE 3000
ENV PORT 3000

# Lancer le serveur Next.js depuis la racine où se trouve maintenant server.js
CMD ["node", "apps/web/server.js"]