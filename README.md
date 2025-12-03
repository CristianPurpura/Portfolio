# Portfolio Profesional

Portfolio moderno y profesional desarrollado con Angular y Tailwind CSS en el frontend, y Node.js/Express en el backend.

## 🚀 Características

- ✨ Diseño moderno y responsivo con Tailwind CSS
- 🎨 Combinación de colores sobria y llamativa
- 📱 Totalmente responsive (móvil, tablet, desktop)
- 🖼️ Sección de proyectos con imágenes y videos
- 📧 Formulario de contacto funcional
- 🔗 Enlaces a redes sociales (GitHub, LinkedIn)
- ⚡ Single Page Application (SPA) con navegación fluida

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm (v9 o superior)

## 🛠️ Instalación

### 1. Backend (Node.js/Express)

```bash
# Instalar dependencias del backend
npm install

# Iniciar el servidor en modo desarrollo
npm run dev
```

El servidor se ejecutará en `http://localhost:3000`

### 2. Frontend (Angular)

```bash
# Navegar a la carpeta del frontend
cd portfolio-frontend

# Instalar dependencias
npm install

# Iniciar la aplicación Angular
npm start
```

La aplicación se ejecutará en `http://localhost:4200`

## 🎨 Personalización

### Información Personal

Edita el archivo `portfolio-frontend/src/app/components/hero/hero.html`:
- Cambia "Tu Nombre" por tu nombre real
- Actualiza la descripción personal
- Modifica los enlaces a GitHub y LinkedIn

### Proyectos

Edita el archivo `portfolio-frontend/src/app/components/projects/projects.ts`:
- Actualiza el array `projects` con tus proyectos reales
- Agrega tus imágenes en `portfolio-frontend/public/assets/projects/`

### Información de Contacto

Edita el archivo `portfolio-frontend/src/app/components/contact/contact.html`:
- Actualiza tu email
- Actualiza tu teléfono
- Actualiza tu ubicación

### Foto de Perfil

Coloca tu foto de perfil en `portfolio-frontend/public/assets/profile.jpg`

## 📧 Configurar Envío de Emails

Para que el formulario de contacto envíe emails reales:

1. Edita el archivo `.env`:
```env
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicacion
```

2. Descomenta y configura nodemailer en `server.js`

## 🏗️ Construir para Producción

### Frontend

```bash
cd portfolio-frontend
npm run build
```

Los archivos compilados estarán en `portfolio-frontend/dist/`

### Desplegar Todo

```bash
# Construir el frontend
cd portfolio-frontend
npm run build
cd ..

# Iniciar el servidor (sirve el backend y el frontend)
npm start
```

## 🎨 Paleta de Colores

- **Primarios**: Azul oscuro y gris (#0c4a6e, #1e293b)
- **Acentos**: Azul vibrante (#0ea5e9) y violeta (#6366f1)
- **Fondo**: Gris oscuro (#111827, #1f2937)

## 📁 Estructura del Proyecto

```
Portfolio/
├── server.js                 # Servidor Express
├── package.json             # Dependencias del backend
├── .env                     # Variables de entorno
└── portfolio-frontend/      # Aplicación Angular
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── navbar/
    │   │   │   ├── hero/
    │   │   │   ├── projects/
    │   │   │   └── contact/
    │   │   └── app.ts
    │   └── styles.css       # Estilos globales con Tailwind
    ├── public/
    │   └── assets/          # Imágenes y recursos
    └── tailwind.config.js   # Configuración de Tailwind
```

## 🤝 Contribuir

Este es un proyecto personal, pero si encuentras algún error o tienes sugerencias, ¡siéntete libre de abrir un issue!

## 📄 Licencia

ISC

---

Desarrollado con ❤️ para impulsar tu carrera profesional
