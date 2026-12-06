FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npx expo export --platform web


FROM caddy:2-alpine
COPY --from=build /app/dist /srv
COPY <<EOF /etc/caddy/Caddyfile
:1212 {
	root * /srv
	encode gzip
	try_files {path} /index.html
	file_server
}
EOF
EXPOSE 1212