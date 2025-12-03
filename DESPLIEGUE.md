# 🚀 Guía de Despliegue

Esta guía te ayudará a publicar tu portfolio en internet de forma gratuita.

## 📋 Antes de Empezar

Asegúrate de tener:
- [ ] Portfolio personalizado con tu información
- [ ] Al menos 3 proyectos agregados
- [ ] Imágenes optimizadas (< 500KB cada una)
- [ ] CV en formato PDF
- [ ] Cuenta de GitHub activa

---

## 🌐 Opción 1: Vercel (Recomendado - Más Fácil)

### Frontend en Vercel

1. **Crea cuenta en Vercel**
   - Ve a https://vercel.com
   - Regístrate con GitHub

2. **Sube tu proyecto a GitHub**
```bash
cd portfolio-frontend
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portfolio-frontend.git
git push -u origin main
```

3. **Importa en Vercel**
   - Click en "Add New Project"
   - Selecciona tu repositorio `portfolio-frontend`
   - Framework Preset: Angular
   - Build Command: `npm run build`
   - Output Directory: `dist/portfolio-frontend/browser`
   - Click "Deploy"

4. **Configura dominio personalizado (opcional)**
   - Ve a Project Settings → Domains
   - Agrega tu dominio personalizado

**URL final:** `https://tu-portfolio.vercel.app`

---

### Backend en Render

1. **Crea cuenta en Render**
   - Ve a https://render.com
   - Regístrate con GitHub

2. **Sube el backend a GitHub**
```bash
cd ..  # Vuelve a la raíz del proyecto
git init
git add .
git commit -m "Initial commit - backend"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/portfolio-backend.git
git push -u origin main
```

3. **Crea Web Service en Render**
   - Click en "New +" → "Web Service"
   - Conecta tu repositorio `portfolio-backend`
   - Configuración:
     - Name: `portfolio-backend`
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Plan: `Free`

4. **Configura Variables de Entorno**
   - En el dashboard, ve a "Environment"
   - Agrega:
     ```
     PORT=10000
     EMAIL_USER=tu_email@gmail.com
     EMAIL_PASS=tu_contraseña_app
     ```

5. **Actualiza CORS en server.js**
```javascript
app.use(cors({
  origin: 'https://tu-portfolio.vercel.app'
}));
```

6. **Actualiza URL del backend en el frontend**

Archivo: `portfolio-frontend/src/app/components/contact/contact.ts`
```typescript
this.http.post('https://tu-backend.onrender.com/api/contact', ...)
```

**URL final:** `https://tu-backend.onrender.com`

---

## 🌐 Opción 2: Netlify (Alternativa)

### Solo Frontend en Netlify

1. **Crea cuenta en Netlify**
   - Ve a https://netlify.com
   - Regístrate con GitHub

2. **Deploy desde GitHub**
   - Click "Add new site" → "Import existing project"
   - Selecciona tu repo `portfolio-frontend`
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist/portfolio-frontend/browser`

3. **Configura redirects**

Crea archivo `portfolio-frontend/public/_redirects`:
```
/*    /index.html   200
```

**URL final:** `https://tu-portfolio.netlify.app`

---

## 🌐 Opción 3: GitHub Pages (Solo Frontend Estático)

### Desplegar en GitHub Pages

1. **Instala angular-cli-ghpages**
```bash
cd portfolio-frontend
npm install -D angular-cli-ghpages
```

2. **Agrega script en package.json**
```json
"scripts": {
  "deploy": "ng build --base-href=/tu-repo/ && npx angular-cli-ghpages --dir=dist/portfolio-frontend/browser"
}
```

3. **Despliega**
```bash
npm run deploy
```

4. **Activa GitHub Pages**
   - Ve a Settings → Pages
   - Source: Deploy from branch
   - Branch: `gh-pages`

**URL final:** `https://tu-usuario.github.io/tu-repo/`

⚠️ **Nota:** GitHub Pages solo soporta contenido estático (no backend)

---

## 🎯 Opción 4: Todo en Render (Full Stack)

Si quieres el backend y frontend juntos:

1. **Construye el frontend**
```bash
cd portfolio-frontend
npm run build
```

2. **Los archivos compilados van a:** `dist/portfolio-frontend/browser`

3. **El server.js ya está configurado** para servir estos archivos

4. **Sube todo a un solo repositorio en GitHub**

5. **Despliega en Render** como se explicó arriba

**Ventaja:** Una sola URL para todo
**Desventaja:** Requiere reconstruir frontend cada vez que cambies algo

---

## 🔧 Configuración de Variables de Entorno

### En Vercel
```
Environment Variables:
- No necesita PORT (lo asigna automáticamente)
```

### En Render
```
Environment Variables:
- PORT=10000
- EMAIL_USER=tu_email@gmail.com
- EMAIL_PASS=tu_app_password
```

### En Netlify
```
Build & Deploy → Environment Variables:
- (Netlify no necesita variables para frontend estático)
```

---

## 🌍 Dominios Personalizados

### Obtener un Dominio

**Opciones de pago:**
- Namecheap: ~$9/año
- Google Domains: ~$12/año
- GoDaddy: ~$15/año

**Opciones gratuitas:**
- Freenom: .tk, .ml, .ga, .cf, .gq (limitados)

### Configurar DNS

#### Para Vercel:
1. Ve a Project Settings → Domains
2. Agrega tu dominio
3. Copia los nameservers
4. Actualiza DNS en tu registrador

#### Para Render:
1. Ve a Settings → Custom Domains
2. Agrega dominio
3. Copia el CNAME
4. Crea registro CNAME en tu DNS

---

## 📊 Monitoreo y Analytics

### Google Analytics (Gratis)

1. **Crea cuenta:** https://analytics.google.com

2. **Instala en Angular:**
```bash
cd portfolio-frontend
npm install --save-dev @types/gtag.js
```

3. **Agrega en index.html:**
```html
<!-- En el <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=TU_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'TU_ID');
</script>
```

---

## 🔒 Certificado SSL (HTTPS)

**Buenas noticias:** Vercel, Netlify y Render incluyen SSL gratis automáticamente.

Tu sitio será: `https://` (no `http://`)

---

## ✅ Checklist Post-Despliegue

- [ ] El sitio carga correctamente
- [ ] Todas las imágenes se ven
- [ ] Los enlaces funcionan
- [ ] El formulario envía mensajes
- [ ] El CV se descarga
- [ ] Responsive funciona bien
- [ ] No hay errores en consola
- [ ] SSL está activo (HTTPS)
- [ ] Analytics está funcionando

---

## 🐛 Problemas Comunes

### Error 404 al recargar página
**Solución:** Configura redirects (ver sección Netlify)

### Imágenes no cargan
**Solución:** Verifica rutas sean relativas: `assets/` no `/assets/`

### CORS Error en formulario
**Solución:** Actualiza origen en server.js con URL real

### Build falla en Vercel
**Solución:** Verifica que `package.json` tenga todas las dependencias

### Backend no responde
**Solución:** Verifica variables de entorno en Render

---

## 📱 Comparte tu Portfolio

Una vez desplegado:

### Actualiza tu LinkedIn
```
Agrega URL en:
- Información de contacto → Sitio web
- Sección "Destacado" → Link externo
- Publicación celebrando tu portfolio
```

### Actualiza tu GitHub
```
En perfil:
- Bio → Agrega link
- Repos → Pin tus mejores proyectos
- README del perfil → Link al portfolio
```

### Comparte en redes
```
Twitter/X: "🚀 Acabo de lanzar mi portfolio! [URL]"
LinkedIn: Post profesional con screenshots
WhatsApp: A contactos relevantes
```

---

## 🎯 Estrategia de Lanzamiento

### Día 1: Deploy
- Despliega frontend y backend
- Verifica que todo funcione

### Día 2: SEO
- Agrega meta tags
- Crea sitemap
- Envía a Google Search Console

### Día 3: Difusión
- Comparte en LinkedIn
- Actualiza CV con URL
- Envía a contactos

### Día 4-7: Feedback
- Pide opiniones
- Ajusta según feedback
- Monitorea analytics

---

## 🚀 Mejoras Continuas

### Actualiza regularmente:
- Agrega nuevos proyectos cada 2-3 meses
- Actualiza tecnologías que aprendes
- Mejora descripciones según feedback
- Optimiza velocidad de carga

### Monitorea:
- Visitas (Google Analytics)
- Tiempo en sitio
- Páginas más vistas
- Conversiones (formulario)

---

## 📞 URLs de Referencia

- **Vercel Docs:** https://vercel.com/docs
- **Render Docs:** https://render.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Angular Deploy:** https://angular.dev/tools/cli/deployment

---

¡Tu portfolio estará en línea y visible para reclutadores de todo el mundo! 🌍✨

**Próximo paso:** Comparte tu URL y empieza a aplicar a trabajos 🎯
