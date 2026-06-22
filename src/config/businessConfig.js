// ============================================
// CONFIGURACIÓN DEL NEGOCIO
// ============================================
// Edita este objeto para personalizar la aplicación
// No necesitas modificar el resto del código

export const businessConfig = {
  // Tema visual: "barberia", "belleza", "salud" o "profesional"
  theme: "belleza",
  
  // Información básica del negocio
  name: "Barbería El Caballero",
  description: "Cortes de cabello y afeitado tradicional con estilo y calidad",
  location: "Calle 123 #45-67, Bogotá, Colombia",
  
  // Número de WhatsApp del negocio (formato: código país + número, sin + ni espacios)
  // Ejemplo: para Colombia 57 + número 3001112233 = 573001112233
  whatsappNumber: "573001112233", // CAMBIAR ESTE NÚMERO POR EL REAL
  
  // Horario de atención (formato 24h)
  businessHours: {
    start: 9,  // 9:00 AM
    end: 19,   // 7:00 PM
  },
  
  // Duración de cada cita en minutos
  slotDuration: 45, // 45 minutos por cita
  
  // Lista de servicios disponibles
  services: [
    {
      id: 1,
      name: "Corte Clásico",
      duration: 30,
      price: 25000,
    },
    {
      id: 2,
      name: "Corte + Barba",
      duration: 45,
      price: 40000,
    },
    {
      id: 3,
      name: "Afeitado Tradicional",
      duration: 30,
      price: 20000,
    },
    {
      id: 4,
      name: "Corte Infantil",
      duration: 25,
      price: 20000,
    },
    {
      id: 5,
      name: "Perfilado de Barba",
      duration: 20,
      price: 15000,
    },
    {
      id: 6,
      name: "Servicio Completo",
      duration: 60,
      price: 55000,
    },
  ],
};
