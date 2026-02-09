# 🪄 Harry Potter API Explorer

Una aplicación web moderna desarrollada con React y TypeScript que permite explorar información detallada sobre personajes y hechizos del universo de Harry Potter.

## ✨ Características

- **Explorar Personajes**: Visualiza todos los personajes de Harry Potter con información detallada
- **Filtrar por Casa**: Filtra personajes por su casa de Hogwarts (Gryffindor, Hufflepuff, Ravenclaw, Slytherin)
- **Búsqueda Inteligente**: Busca personajes por nombre en tiempo real
- **Catálogo de Hechizos**: Descubre todos los hechizos del mundo mágico
- **Interfaz Responsiva**: Funciona perfectamente en dispositivos móviles, tablets y escritorio
- **Diseño Moderno**: Interfaz limpia y atractiva con Tailwind CSS

## 🛠️ Tecnologías Utilizadas

- **React 19.2** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite** - Bundler rápido y moderno
- **Axios** - Cliente HTTP para consumir APIs
- **Tailwind CSS 4.1** - Framework de estilos
- **PostCSS** - Procesador de CSS

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/usuario/miApi.git
cd miApi
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en navegador en: `http://localhost:5173`

## 📝 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo con HMR (Hot Module Replacement)
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la construcción de producción
- `npm run lint` - Ejecuta el linter para verificar el código

## 📁 Estructura del Proyecto

```
src/
├── api/                    # Servicios de API
│   └── harryPotterApi.ts   # Cliente HTTP con Axios
├── components/            # Componentes reutilizables
│   ├── CharacterCard.tsx   # Tarjeta de personaje
│   ├── SpellCard.tsx       # Tarjeta de hechizo
│   ├── Header.tsx          # Encabezado
│   ├── Footer.tsx          # Pie de página
│   ├── Loading.tsx         # Indicador de carga
│   ├── Error.tsx           # Visualización de errores
│   ├── FilterButtons.tsx    # Botones de filtro
│   ├── Container.tsx       # Contenedor central
│   └── index.ts            # Exportaciones
├── pages/                 # Páginas de la aplicación
│   ├── HomePage.tsx        # Página principal
│   ├── CharactersPage.tsx   # Página de personajes
│   ├── SpellsPage.tsx       # Página de hechizos
│   └── index.ts            # Exportaciones
├── hooks/                # Custom hooks
│   └── useApi.ts         # Hook para consumir API
├── types/                # Definiciones de TypeScript
│   └── index.ts          # Interfaces
├── constants/            # Constantes de la aplicación
│   └── api.ts            # URLs y endpoints
├── App.tsx              # Componente raíz
├── main.tsx             # Punto de entrada
└── index.css            # Estilos globales
```

## 🌐 Pagina vercel activa:

[ <img width="441" height="757" alt="image" src="https://github.com/user-attachments/assets/f261562a-a35b-4cf7-b19e-21ed4a723725" />](https://miapi.vercel.app/)


### Endpoints Principales

- `/api/characters` - Obtiene todos los personajes
- `/api/characters/students` - Obtiene todos los estudiantes
- `/api/characters/staff` - Obtiene todo el personal de Hogwarts
- `/api/characters/house/{house}` - Obtiene personajes por casa
- `/api/spells` - Obtiene todos los hechizos

## 🎯 Funcionalidades Detalladas

### Página Principal
- Vista general de la aplicación
- Información destacada de personajes (estudiantes y personal)
- Estadísticas generales (total de personajes, estudiantes, personal)
- Enlaces rápidos a otras secciones

### Página de Personajes
- Listado completo de personajes con información detallada
- Búsqueda por nombre
- Filtrado por casa de Hogwarts
- Visualización de tarjetas con:
  - Imagen del personaje
  - Nombre y datos personales
  - Casa de Hogwarts
  - Especie y género
  - Actor/Actriz
  - Patronus (si aplica)
  - Estado (vivo/fallecido)
  - Etiquetas de rol (estudiante, personal, mago)

### Página de Hechizos
- Catálogo completo de hechizos
- Búsqueda por nombre
- Descripción de cada hechizo

## 🎨 Diseño y Responsividad

La aplicación utiliza un diseño responsivo que se adapta a diferentes tamaños de pantalla:

- **Móviles** (< 768px): Diseño de una columna
- **Tablets** (768px - 1024px): Diseño de dos columnas
- **Escritorio** (> 1024px): Diseño de tres columnas

Todos los componentes están optimizados para mostrar correctamente en cualquier dispositivo.

## 🔧 Configuración de Desarrollo

### ESLint

El proyecto incluye configuración de ESLint para mantener la calidad del código:

```bash
npm run lint
```

### TypeScript

Configuración estricta de TypeScript para mayor seguridad de tipos:

- `moduleResolution: "bundler"`
- `verbatimModuleSyntax: true`
- `noEmit: true`

## 📦 Build para Producción

Para crear una construcción optimizada para producción:

```bash
npm run build
```

Esto generará una carpeta `dist/` con los archivos optimizados.

## 🚀 Despliegue en Vercel

### Pasos para desplegar:

1. **Crear cuenta en Vercel** (si no tienes): https://vercel.com

2. **Conectar repositorio a Vercel**:
   - Ir a Vercel Dashboard
   - Hacer clic en "New Project"
   - Seleccionar el repositorio de GitHub

3. **Configurar el proyecto**:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Variables de Entorno** (si aplica):
   - No se requieren para esta aplicación

5. **Deploy**:
   - Hacer clic en "Deploy"
   - Vercel construirá e desplegará automáticamente

El sitio estará disponible en una URL como: `https://tu-proyecto.vercel.app`

## 🧹 Buenas Prácticas Implementadas

### Clean Code
- ✅ Nombres descriptivos y consistentes
- ✅ Componentes pequeños y enfocados
- ✅ Funciones puras
- ✅ DRY (Don't Repeat Yourself)
- ✅ Separación de responsabilidades

### Seguridad
- ✅ Validación de tipos con TypeScript
- ✅ Manejo seguro de errores
- ✅ Datos sensibles no expuestos

### Rendimiento
- ✅ Lazy loading de componentes
- ✅ Optimización de imágenes
- ✅ Caching de Axios
- ✅ Code splitting automático

## 📝 Convenciones de Nombres

- **Componentes**: PascalCase (ej: `CharacterCard`)
- **Funciones y variables**: camelCase (ej: `getAllCharacters`)
- **Constantes**: UPPER_CASE (ej: `API_BASE_URL`)
- **Tipos e Interfaces**: PascalCase (ej: `Character`)
- **Archivos**: 
  - Componentes: PascalCase.tsx
  - Funciones: camelCase.ts
  - Tipos: index.ts

## 🐛 Solución de Problemas

### El servidor no inicia
```bash
npm install
npm run dev
```

### Error de CORS (si ocurre)
La API de Harry Potter permite CORS, pero si hay problemas:
- Verifica que la URL de la API sea correcta
- Intenta usar una VPN si la API está bloqueada en tu región

### Problemas de dependencias
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Documentación de la API

Para más información sobre los datos disponibles, visita:
- [HP-API Documentación](https://hp-api.onrender.com/)

## 👨‍💻 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [HP-API](https://github.com/bethfraser/hp-api) por proporcionar los datos
- [React](https://react.dev) por el framework
- [Tailwind CSS](https://tailwindcss.com) por los estilos
- [Vite](https://vite.dev) por el bundler

## 📞 Contacto

Si tienes preguntas o sugerencias, siéntete libre de abrir un issue en el repositorio.

---

**Última actualización**: Febrero 2026
# miApi
