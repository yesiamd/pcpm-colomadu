
# Tahap 1: Build aplikasi React + Vite
FROM node:22-alpine AS builder

WORKDIR /app

# Salin file dependensi
COPY package.json package-lock.json ./

# Instal dependensi
RUN npm ci

# Salin source code frontend
COPY . .

# Alamat API yang diakses browser
ARG VITE_API_URL=http://localhost:8000
ENV VITE_API_URL=${VITE_API_URL}

# Build aplikasi
RUN npm run build


# Tahap 2: Jalankan hasil build menggunakan Nginx
FROM nginx:alpine

# Hapus konfigurasi default Nginx
RUN rm /etc/nginx/conf.d/default.conf

# Salin konfigurasi Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Salin hasil build Vite
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
