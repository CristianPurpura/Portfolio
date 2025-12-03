# 🎨 Guía de Personalización del Portfolio

Esta guía te ayudará a personalizar tu portfolio para que refleje tu información y proyectos.

## 📝 Paso 1: Información Personal

### Editar la Sección Hero (Presentación)

**Archivo:** `portfolio-frontend/src/app/components/hero/hero.html`

Busca y reemplaza:
- `"Tu Nombre"` → Tu nombre completo
- `"Desarrollador Full Stack"` → Tu título profesional
- El párrafo de descripción con tu propia presentación
- `"https://github.com/tu-usuario"` → Tu URL de GitHub
- `"https://linkedin.com/in/tu-usuario"` → Tu URL de LinkedIn

### Agregar tu Foto de Perfil

1. Coloca tu foto en: `portfolio-frontend/public/assets/profile.jpg`
2. Formato recomendado: JPG o PNG
3. Tamaño recomendado: 500x500 píxeles mínimo (cuadrada)

## 🚀 Paso 2: Tus Proyectos

**Archivo:** `portfolio-frontend/src/app/components/projects/projects.ts`

### Estructura de un Proyecto

```typescript
{
  id: 1,
  title: 'Nombre del Proyecto',
  description: 'Descripción breve del proyecto (1-2 líneas)',
  imageUrl: 'assets/projects/proyecto1.jpg',  // Para imagen
  videoUrl: 'assets/projects/proyecto1.mp4',  // Para video (opcional)
  technologies: ['Tech1', 'Tech2', 'Tech3'],
  demoUrl: 'https://demo.com',               // URL del demo (opcional)
  githubUrl: 'https://github.com/user/repo'  // URL del repo
}
```

### Agregar Imágenes/Videos de Proyectos

1. Coloca las imágenes en: `portfolio-frontend/public/assets/projects/`
2. Nombres sugeridos: `proyecto1.jpg`, `proyecto2.jpg`, etc.
3. Para videos: formato MP4, tamaño máximo 5MB recomendado

### Ejemplo de Proyecto Real

```typescript
{
  id: 1,
  title: 'Sistema de Biblioteca Digital',
  description: 'Aplicación web para gestión de biblioteca universitaria con préstamos, devoluciones y catálogo en línea.',
  imageUrl: 'assets/projects/biblioteca.jpg',
  technologies: ['Angular', 'Spring Boot', 'MySQL', 'Material Design'],
  demoUrl: 'https://biblioteca-demo.herokuapp.com',
  githubUrl: 'https://github.com/usuario/biblioteca-digital'
}
```

## 📧 Paso 3: Información de Contacto

**Archivo:** `portfolio-frontend/src/app/components/contact/contact.html`

Busca y reemplaza:
- `tu.email@ejemplo.com` → Tu email real
- `+123 456 7890` → Tu número de teléfono
- `Tu Ciudad, País` → Tu ubicación
- URLs de redes sociales (GitHub, LinkedIn)

## ⚙️ Paso 4: Configurar Envío de Emails (Opcional)

Si quieres que el formulario envíe emails reales:

### 1. Configurar Gmail (Recomendado)

1. Crea una contraseña de aplicación en tu Gmail:
   - Ve a tu Cuenta de Google → Seguridad
   - Activa la verificación en 2 pasos
   - Ve a "Contraseñas de aplicación"
   - Genera una contraseña para "Correo"

2. Edita el archivo `.env` en la raíz:
```env
PORT=3000
EMAIL_USER=tu.email@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicacion
```

### 2. Descomentar código en server.js

Busca y descomenta las líneas de nodemailer en `server.js` (están marcadas con comentarios)

## 🎨 Paso 5: Personalizar Colores (Opcional)

**Archivo:** `portfolio-frontend/tailwind.config.js`

Puedes cambiar la paleta de colores modificando los valores:

```javascript
colors: {
  primary: {
    // Azul - Color principal
    500: '#0ea5e9',  // Cambia este valor
    600: '#0284c7',
    // ...
  },
  accent: {
    // Violeta - Color de acento
    500: '#6366f1',  // Cambia este valor
    600: '#4f46e5',
  }
}
```

**Herramienta recomendada:** https://uicolors.app/create para generar paletas

## 📄 Paso 6: Agregar tu CV

1. Coloca tu CV en PDF en: `portfolio-frontend/public/assets/cv.pdf`
2. El botón "Descargar CV" en el navbar ya está configurado

## 🚀 Iniciar el Proyecto

### Desarrollo

```bash
# Terminal 1 - Backend
npm start

# Terminal 2 - Frontend  
cd portfolio-frontend
npm start
```

Abre: http://localhost:4200

### Producción

```bash
# Construir frontend
cd portfolio-frontend
npm run build
cd ..

# Iniciar todo (backend sirve el frontend compilado)
npm start
```

Abre: http://localhost:3000

## 🎯 Checklist de Personalización

- [ ] Cambié mi nombre y título profesional
- [ ] Actualicé mi descripción personal
- [ ] Agregué mi foto de perfil
- [ ] Configuré mis enlaces de GitHub y LinkedIn
- [ ] Agregué mis proyectos reales
- [ ] Subí imágenes/videos de mis proyectos
- [ ] Actualicé mi información de contacto
- [ ] Agregué mi CV en PDF
- [ ] (Opcional) Configuré el envío de emails
- [ ] (Opcional) Personalicé los colores

## 🐛 Solución de Problemas

### El frontend no se ve bien
- Verifica que Tailwind se instaló correctamente: `npm list tailwindcss`
- Reconstruye: `npm run build`

### El formulario no envía emails
- Verifica el archivo `.env`
- Revisa la consola del backend para errores
- Asegúrate de haber configurado nodemailer en `server.js`

### Errores de compilación
- Borra `node_modules` y reinstala: `npm install`
- Limpia caché: `npm cache clean --force`

## 📚 Recursos Adicionales

- **Tailwind CSS:** https://tailwindcss.com/docs
- **Angular:** https://angular.dev/docs
- **Íconos:** https://heroicons.com/
- **Imágenes gratis:** https://unsplash.com/

## 🤝 Soporte

Si tienes dudas o problemas, revisa:
1. La consola del navegador (F12) para errores del frontend
2. La terminal del backend para errores del servidor
3. El archivo README.md principal para instrucciones generales

¡Éxito con tu búsqueda laboral! 🎉
