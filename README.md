# 📅 Sistema de Reservas con WhatsApp

Aplicación web de reservas para pequeños negocios (ej: barberías, salones, etc.) que permite a los clientes agendar citas y confirmarlas directamente por WhatsApp.

## ✨ Características

- **Sin backend ni base de datos**: Toda la lógica vive en el frontend
- **Confirmación por WhatsApp**: Genera automáticamente un enlace con mensaje pre-llenado
- **Configuración fácil**: Personaliza el negocio editando un solo archivo
- **Mobile-first**: Diseño optimizado para dispositivos móviles
- **Accesible**: Foco de teclado visible y respeta `prefers-reduced-motion`
- **Estilo profesional**: Tema elegante con tonos oscuros y acentos dorados

## 🚀 Instalación y Ejecución Local

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Configurar el negocio**
   
   Edita el archivo `src/config/businessConfig.js` y personaliza:
   - Nombre del negocio
   - Descripción y ubicación
   - Número de WhatsApp (formato: 57XXXXXXXXXX)
   - Horario de atención
   - Lista de servicios (nombre, duración, precio)

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   
   Visita `http://localhost:5173` (o la URL que te indique Vite)

## 🌐 Despliegue en Vercel

### Opción 1: Desde el panel de Vercel (recomendado)

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Crea un nuevo proyecto
3. Importa tu repositorio de GitHub (o sube los archivos manualmente)
4. Vercel detectará automáticamente que es un proyecto Vite
5. Haz clic en "Deploy"

### Opción 2: Usando Vercel CLI

1. Instala Vercel CLI (si no lo tienes):
   ```bash
   npm install -g vercel
   ```

2. Ejecuta en la carpeta del proyecto:
   ```bash
   vercel
   ```

3. Sigue las instrucciones en pantalla

### Opción 3: Desde GitHub

1. Sube tu código a un repositorio de GitHub
2. Ve a tu dashboard de Vercel
3. Haz clic en "Add New Project"
4. Importa el repositorio
5. Configura las opciones (Vercel detectará Vite automáticamente)
6. Haz clic en "Deploy"

## 📝 Configuración del Negocio

El archivo `src/config/businessConfig.js` contiene toda la configuración:

```javascript
export const businessConfig = {
  name: "Barbería El Caballero",
  description: "Cortes de cabello y afeitado tradicional",
  location: "Calle 123 #45-67, Bogotá, Colombia",
  whatsappNumber: "573001112233", // CAMBIAR ESTE NÚMERO
  businessHours: {
    start: 9,  // 9:00 AM
    end: 19,   // 7:00 PM
  },
  slotDuration: 45, // minutos por cita
  services: [
    {
      id: 1,
      name: "Corte Clásico",
      duration: 30,
      price: 25000,
    },
    // ... más servicios
  ],
};
```

## 🎨 Personalización

### Colores

Edita `tailwind.config.js` para cambiar la paleta de colores:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Tonos principales
      },
      accent: {
        // Color de acento (actualmente dorado)
      },
    },
  },
}
```

### Fuentes

Las fuentes se cargan desde Google Fonts en `index.html`. Actualmente usa:
- **Playfair Display** para títulos (elegante, serif)
- **Inter** para cuerpo de texto (limpia, sans-serif)

## 📱 Flujo del Usuario

1. El cliente ve la información del negocio
2. **Paso 1**: Elige un servicio de la lista
3. **Paso 2**: Selecciona una fecha (próximos 7 días)
4. **Paso 3**: Elige una hora disponible
5. **Paso 4**: Ingresa su nombre
6. **Resumen**: Ve en tiempo real lo seleccionado
7. **Confirmación**: Al hacer clic, abre WhatsApp con mensaje pre-llenado

## 🔧 Tecnologías

- **React 18** - Framework UI
- **Vite** - Build tool y servidor de desarrollo
- **Tailwind CSS** - Estilos utility-first
- **Google Fonts** - Tipografía

## ♿ Accesibilidad

- Foco de teclado visible en todos los elementos interactivos
- Atributos ARIA apropiados
- Respeta `prefers-reduced-motion` para usuarios sensibles al movimiento
- Etiquetas semánticas HTML5
- Contraste de colores adecuado

## 📄 Estructura del Proyecto

```
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx
│   │   ├── ServiceSelection.jsx
│   │   ├── DateSelection.jsx
│   │   ├── TimeSelection.jsx
│   │   ├── CustomerNameInput.jsx
│   │   ├── Summary.jsx
│   │   └── WhatsAppButton.jsx
│   ├── config/             # Configuración
│   │   └── businessConfig.js
│   ├── utils/              # Utilidades
│   │   ├── dateUtils.js
│   │   └── whatsappUtils.js
│   ├── App.jsx             # Componente principal
│   ├── main.jsx            # Punto de entrada
│   └── index.css           # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🤝 Contribuir

Este es un MVP diseñado para ser fácil de personalizar. Si necesitas agregar funcionalidades:

- **Backend**: Considera usar Firebase, Supabase o un backend simple
- **Base de datos**: Para persistencia de reservas
- **Autenticación**: Para gestión de citas por parte del negocio
- **Pagos**: Integración con pasarelas como Wompi o PayU

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso personal y comercial.

## 💡 Tips

- **Número de WhatsApp**: Usa el formato sin + ni espacios (ej: 573001112233)
- **Horarios**: En formato 24h (9 = 9:00 AM, 19 = 7:00 PM)
- **Precios**: En pesos colombianos (COP)
- **Duración**: En minutos por cada cita

## 🐛 Troubleshooting

### Vite no inicia
```bash
# Limpia node_modules y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Tailwind no funciona
Asegúrate de que `postcss.config.js` y `tailwind.config.js` estén en la raíz del proyecto.

### Enlace de WhatsApp no funciona
Verifica que el número esté en el formato correcto: código de país + número (sin + ni espacios).

---

¡Hecho con ❤️ para pequeños negocios!
