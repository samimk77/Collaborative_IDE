# --- Stage 1: Build the Frontend ---
FROM node:20-alpine as frontend-builder

WORKDIR /app

# Copy package config files first for caching optimization
COPY ./Frontend/package*.json ./

RUN npm install

# Copy the rest of the frontend source code and compile
COPY ./Frontend ./
RUN npm run build


# --- Stage 2: Prepare Backend & Assemble ---
FROM node:20-alpine

WORKDIR /app

# Copy backend package config files first for caching optimization
COPY ./Backend/package*.json ./

RUN npm install --omit=dev

# Copy the rest of the backend source code
COPY ./Backend ./

# Copy compiled static frontend assets into Backend/public folder
COPY --from=frontend-builder /app/dist /app/public

EXPOSE 3000

# Start the application server
CMD ["node", "server.js"]