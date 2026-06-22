// ============================================
// SISTEMA DE TEMAS
// ============================================
// Cada tema define colores y fuentes para personalizar la apariencia
// Para usar un tema, cambia el campo "theme" en businessConfig.js

export const themes = {
  // Barbería: clásico, oscuro y elegante
  barberia: {
    colors: {
      background: '#1A1410',
      surface: '#241C16',
      text: '#EDE3D3',
      textMuted: '#B8A88F',
      accent: '#C99A4B',
      accentText: '#1A1410',
      border: '#3A2E22',
    },
    fonts: {
      display: 'Playfair Display',
      body: 'Inter',
    },
  },

  // Belleza: suave y femenino (uñas, spa, estética)
  belleza: {
    colors: {
      background: '#FBF5F3',
      surface: '#FFFFFF',
      text: '#3A2E33',
      textMuted: '#8A7077',
      accent: '#B76E79',
      accentText: '#FFFFFF',
      border: '#EAD9D6',
    },
    fonts: {
      display: 'Fraunces',
      body: 'Inter',
    },
  },

  // Salud: limpio y confiable (consultorios, odontología, psicología)
  salud: {
    colors: {
      background: '#F2F7FA',
      surface: '#FFFFFF',
      text: '#1F3A4D',
      textMuted: '#5E7689',
      accent: '#2E8FA8',
      accentText: '#FFFFFF',
      border: '#D5E4EC',
    },
    fonts: {
      display: 'Poppins',
      body: 'Inter',
    },
  },

  // Profesional: neutro y versátil (default para cualquier negocio)
  profesional: {
    colors: {
      background: '#F6F6F5',
      surface: '#FFFFFF',
      text: '#232323',
      textMuted: '#6B6B6B',
      accent: '#1F7A5C',
      accentText: '#FFFFFF',
      border: '#E4E4E2',
    },
    fonts: {
      display: 'Poppins',
      body: 'Inter',
    },
  },
};
