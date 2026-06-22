// Utilidades para manejo de fechas

/**
 * Genera los próximos 7 días a partir de hoy
 * @returns {Array} Array de objetos Date
 */
export const getNext7Days = () => {
  const days = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    days.push(date);
  }
  
  return days;
};

/**
 * Formatea una fecha para mostrarla de forma legible
 * @param {Date} date - Fecha a formatear
 * @returns {String} Fecha formateada (ej: "lunes, 15 de enero")
 */
export const formatDateReadable = (date) => {
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  return date.toLocaleDateString('es-CO', options);
};

/**
 * Formatea una fecha corta para botones (ej: "Lun 15")
 * @param {Date} date - Fecha a formatear
 * @returns {String} Fecha corta
 */
export const formatDateShort = (date) => {
  const options = { weekday: 'short', day: 'numeric' };
  return date.toLocaleDateString('es-CO', options);
};

/**
 * Verifica si una fecha es hoy
 * @param {Date} date - Fecha a verificar
 * @returns {Boolean}
 */
export const isToday = (date) => {
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

/**
 * Genera franjas horarias basadas en el horario del negocio
 * @param {Number} startHour - Hora de inicio (formato 24h)
 * @param {Number} endHour - Hora de fin (formato 24h)
 * @param {Number} slotDuration - Duración de cada franja en minutos
 * @returns {Array} Array de strings con las horas (ej: ["9:00", "9:45", "10:30"])
 */
export const generateTimeSlots = (startHour, endHour, slotDuration) => {
  const slots = [];
  let currentHour = startHour;
  let currentMinute = 0;
  
  while (currentHour < endHour) {
    // Formatear la hora
    const hour = currentHour.toString().padStart(2, '0');
    const minute = currentMinute.toString().padStart(2, '0');
    slots.push(`${hour}:${minute}`);
    
    // Avanzar al siguiente slot
    currentMinute += slotDuration;
    if (currentMinute >= 60) {
      currentHour += Math.floor(currentMinute / 60);
      currentMinute = currentMinute % 60;
    }
  }
  
  return slots;
};

/**
 * Formatea el precio en pesos colombianos
 * @param {Number} price - Precio a formatear
 * @returns {String} Precio formateado (ej: "$25.000")
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price);
};
