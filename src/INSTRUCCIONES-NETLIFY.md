# 📘 Guía Paso a Paso: Despliegue en Netlify

Esta guía te llevará paso a paso para desplegar Black Wolf Security en Netlify.

## ✅ Pre-requisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js 18 o superior** - [Descargar aquí](https://nodejs.org/)
- **Git** (opcional, pero recomendado) - [Descargar aquí](https://git-scm.com/)
- Una cuenta en **Netlify** - [Crear cuenta gratis](https://app.netlify.com/signup)

## 📦 Paso 1: Preparar el Proyecto

### 1.1 Abrir Terminal en VS Code

- Abre Visual Studio Code
- Ve a **Terminal → New Terminal** (o presiona `` Ctrl + ` ``)
- Asegúrate de estar en la carpeta del proyecto

### 1.2 Verificar Node.js

```bash
node --version
```

Deberías ver algo como `v18.x.x` o superior.

### 1.3 Instalar Dependencias

```bash
npm install
```

**Esto puede tomar 3-5 minutos.** Verás muchas líneas de texto mientras se descargan las dependencias.

### 1.4 Construir el Proyecto

```bash
npm run build
```

Si todo sale bien, verás:
- ✓ Mensajes de éxito en verde
- Una nueva carpeta llamada `/dist` aparecerá en tu proyecto

**❌ Si ves errores:**
- Copia el mensaje de error completo
- Es probable que necesites ajustar algo en el código

## 🚀 Paso 2: Desplegar en Netlify

Tienes 3 opciones. **Te recomiendo la Opción 1 si planeas actualizar el sitio frecuentemente.**

---

## 🌟 OPCIÓN 1: Despliegue con GitHub (Recomendado)

### Ventajas:
- ✅ Despliegues automáticos cuando hagas cambios
- ✅ Historial de versiones
- ✅ Fácil de actualizar

### Paso 2.1: Crear Repositorio en GitHub

1. Ve a [GitHub](https://github.com/) e inicia sesión
2. Haz clic en el botón **"+" → New repository**
3. Ponle un nombre: `black-wolf-security`
4. Déjalo como **Public** (o Private si tienes plan pago)
5. **NO** marques "Initialize this repository with a README"
6. Haz clic en **"Create repository"**

### Paso 2.2: Subir tu Código a GitHub

En tu terminal de VS Code, ejecuta estos comandos **uno por uno**:

```bash
# Inicializar Git (si no lo has hecho)
git init

# Agregar todos los archivos
git add .

# Crear el primer commit
git commit -m "Sitio web Black Wolf Security - versión inicial"

# Conectar con GitHub (REEMPLAZA con TU URL)
git remote add origin https://github.com/TU-USUARIO/black-wolf-security.git

# Subir el código
git branch -M main
git push -u origin main
```

**📝 Nota:** Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub.

### Paso 2.3: Conectar Netlify con GitHub

1. Ve a [Netlify](https://app.netlify.com/) e inicia sesión
2. Haz clic en **"Add new site"**
3. Selecciona **"Import an existing project"**
4. Haz clic en **"GitHub"**
5. Autoriza a Netlify para acceder a tus repositorios
6. Busca y selecciona **"black-wolf-security"**
7. Netlify detectará automáticamente la configuración:
   - Build command: `npm run build`
   - Publish directory: `dist`
8. Haz clic en **"Deploy site"**

### 🎉 ¡Listo!

Netlify comenzará a construir tu sitio. En 2-3 minutos, tendrás:
- Una URL única (ej: `https://adorable-dragon-123456.netlify.app`)
- SSL/HTTPS automático
- CDN global

### 📝 Para Actualizar el Sitio

Cada vez que hagas cambios:

```bash
git add .
git commit -m "Descripción de los cambios"
git push
```

Netlify detectará los cambios y desplegará automáticamente la nueva versión.

---

## ⚡ OPCIÓN 2: Despliegue Rápido con Netlify CLI

### Ventajas:
- ✅ Rápido y directo desde la terminal
- ✅ Control total desde VS Code

### Paso 2.1: Instalar Netlify CLI

```bash
npm install -g netlify-cli
```

### Paso 2.2: Iniciar Sesión

```bash
netlify login
```

Se abrirá tu navegador. Autoriza la aplicación.

### Paso 2.3: Desplegar

```bash
# Primera vez - deploy de prueba
netlify deploy

# Selecciona:
# - "Create & configure a new site"
# - Elige tu team
# - Dale un nombre al sitio
# - Publish directory: ./dist

# Cuando estés listo para producción
netlify deploy --prod
```

---

## 📦 OPCIÓN 3: Despliegue Manual (Drag & Drop)

### Ventajas:
- ✅ Muy sencillo
- ✅ No requiere Git ni CLI

### Pasos:

1. **Asegúrate de haber construido el proyecto:**
   ```bash
   npm run build
   ```

2. **Ve a Netlify Drop:**
   - Abre [https://app.netlify.com/drop](https://app.netlify.com/drop)

3. **Arrastra la carpeta `/dist`:**
   - En VS Code, busca la carpeta `/dist` en el explorador de archivos
   - Haz clic derecho → **"Reveal in File Explorer"** (Windows) o **"Reveal in Finder"** (Mac)
   - Arrastra la carpeta completa `/dist` al área de Netlify Drop

4. **¡Listo!** Tu sitio estará en línea en segundos.

**⚠️ Importante:** Con esta opción, cada vez que quieras actualizar el sitio, tendrás que:
1. Hacer cambios en el código
2. Ejecutar `npm run build`
3. Arrastrar la nueva carpeta `/dist` a Netlify

---

## 🎨 Personalizar el Dominio

Una vez desplegado, puedes:

1. **Cambiar el nombre del sitio:**
   - En Netlify: **Site settings → Site details → Change site name**
   - Ej: `black-wolf-security.netlify.app`

2. **Usar tu propio dominio:**
   - En Netlify: **Domain settings → Add custom domain**
   - Sigue las instrucciones para configurar el DNS

---

## 🐛 Solución de Problemas Comunes

### Error: "command not found: npm"

**Solución:** Instala Node.js desde [nodejs.org](https://nodejs.org/)

### Error durante "npm install"

**Solución:** 
```bash
# Limpia caché y vuelve a intentar
npm cache clean --force
rm -rf node_modules
npm install
```

### Error durante "npm run build"

**Posibles causas:**
1. Revisa que todos los archivos estén guardados
2. Verifica errores de TypeScript en la terminal
3. Asegúrate de que no haya importaciones rotas

### La carpeta /dist no aparece

**Solución:**
- Actualiza el explorador de archivos de VS Code (clic derecho → Refresh)
- O cierra y abre VS Code de nuevo

### El sitio se ve diferente en Netlify

**Solución:**
- Limpia el caché de Netlify: **Deploys → Trigger deploy → Clear cache and deploy**

---

## 📞 ¿Necesitas Ayuda?

- **Netlify Docs:** [docs.netlify.com](https://docs.netlify.com/)
- **Netlify Support:** [community.netlify.com](https://community.netlify.com/)

---

## ✅ Checklist Final

Antes de considerar el sitio "listo":

- [ ] El sitio se ve bien en desktop
- [ ] El sitio se ve bien en móvil (usa las DevTools de Chrome)
- [ ] Todos los enlaces funcionan
- [ ] Las redes sociales apuntan a las URLs correctas
- [ ] El dominio personalizado está configurado (si aplica)
- [ ] SSL/HTTPS está activo (automático en Netlify)

¡Éxito con tu despliegue! 🚀