# Imagen base oficial de Node.js
FROM node:18

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar package.json y package-lock.json primero
COPY package*.json ./

# Instalar dependencias
RUN npm ci --only=production

# Copiar el resto del código del proyecto
COPY . .

# Exponer el puerto de la aplicación
EXPOSE 8080

# Comando de inicio
CMD ["npm", "start"]