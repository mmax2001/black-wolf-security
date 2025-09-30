# Black Wolf Security S.R.L.

Sitio web corporativo para Black Wolf Security - Empresa líder en servicios de seguridad integral.

## 🚀 Configuración Inicial

Este proyecto fue creado en Figma Make. Para poder construirlo y desplegarlo, sigue estos pasos:

### 1️⃣ Instalación de Dependencias

```bash
# Asegúrate de tener Node.js 18 o superior instalado
node --version

# Instala todas las dependencias
npm install
```

**Nota:** La instalación puede tomar varios minutos ya que hay muchas dependencias de UI.

### 2️⃣ Desarrollo Local

```bash
# Inicia el servidor de desarrollo
npm run dev

# El sitio estará disponible en http://localhost:5173
```

### 3️⃣ Construcción para Producción

```bash
# Compila el proyecto y genera la carpeta /dist
npm run build

# Vista previa de la construcción
npm run preview
```

**Importante:** Después de ejecutar `npm run build`, se creará la carpeta `/dist` que contiene todos los archivos optimizados para producción.

## 🌐 Despliegue en Netlify

### Opción 1: Despliegue mediante Git (Recomendado)

1. **Inicializa un repositorio Git (si no lo has hecho):**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Black Wolf Security website"
   ```

2. **Sube tu proyecto a GitHub:**
   - Crea un nuevo repositorio en [GitHub](https://github.com/new)
   - Sigue las instrucciones para subir tu código:
     ```bash
     git remote add origin https://github.com/tu-usuario/black-wolf-security.git
     git branch -M main
     git push -u origin main
     ```

3. **Despliega en Netlify:**
   - Ve a [Netlify](https://app.netlify.com/)
   - Haz clic en "Add new site" → "Import an existing project"
   - Selecciona GitHub y autoriza Netlify
   - Selecciona tu repositorio
   - Netlify detectará automáticamente la configuración del archivo `netlify.toml`
   - Haz clic en "Deploy site"

### Opción 2: Despliegue mediante Netlify CLI

```bash
# Instala Netlify CLI globalmente
npm install -g netlify-cli

# Inicia sesión en Netlify
netlify login

# Construye el proyecto
npm run build

# Despliega el sitio (primera vez)
netlify deploy

# Cuando estés listo para producción
netlify deploy --prod
```

### Opción 3: Despliegue manual (Drag & Drop)

1. **Construye el proyecto:**
   ```bash
   npm install
   npm run build
   ```

2. **Despliega en Netlify:**
   - Ve a [Netlify Drop](https://app.netlify.com/drop)
   - Arrastra y suelta la carpeta `/dist` en el área de despliegue
   - ¡Listo! Tu sitio estará en línea en segundos

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm o yarn
- Git (para despliegue mediante repositorio)

## 🛠️ Instalación Local

```bash
# Instala las dependencias
npm install

# Ejecuta el servidor de desarrollo
npm run dev

# Construye para producción
npm run build

# Vista previa de la construcción de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
/
├── components/          # Componentes React
│   ├── Hero.tsx        # Sección principal
│   ├── About.tsx       # Presentación de la empresa
│   ├── MissionVision.tsx
│   ├── WhyUs.tsx
│   ├── Values.tsx
│   ├── Team.tsx
│   ├── Services.tsx
│   ├── Contact.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── styles/
│   └── globals.css     # Estilos globales con Tailwind CSS
├── App.tsx             # Componente principal
├── netlify.toml        # Configuración de Netlify
└── README.md
```

## 🎨 Características

- ✨ Diseño moderno y elegante con tipografías Playfair Display e Inter
- 🌙 Esquema de colores oscuro con dorado
- 📱 Totalmente responsive
- ⚡ Optimizado para rendimiento
- 🔒 Headers de seguridad configurados
- 🎯 Navegación suave entre secciones
- 📧 Información de contacto y redes sociales

## 🔧 Personalización

### Cambiar Colores

Edita las variables CSS en `/styles/globals.css`:

```css
:root {
  --primary: #d4af37;  /* Color dorado principal */
  --background: #0a0a0a;  /* Fondo negro */
  /* ... más variables */
}
```

### Actualizar Contenido

Cada sección está en su propio componente en la carpeta `/components/`. Edita el archivo correspondiente para actualizar el contenido.

## 📞 Contacto

- **Email:** info@blackwolfsecurity.com
- **Teléfono:** +54 11 1234-5678
- **Emergencias:** 0800-999-WOLF (9653)

## 📄 Licencia

© 2025 Black Wolf Security S.R.L. Todos los derechos reservados.