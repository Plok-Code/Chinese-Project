# Le site Kapian est entièrement statique : on le construit, puis nginx sert les fichiers.
#   docker compose up --build   puis   http://localhost:8080
FROM node:22-alpine AS construction
WORKDIR /app
ARG NEXT_PUBLIC_SUPABASE_URL=""
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=""
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL \
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY \
    NEXT_TELEMETRY_DISABLED=1
COPY . .
RUN npm ci --ignore-scripts && npm run build --workspace @mandarin-trainer/web

FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=construction /app/apps/web/out /usr/share/nginx/html
EXPOSE 80
