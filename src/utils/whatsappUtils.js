// Utilidades para generar enlace de WhatsApp

/**
 * Genera el enlace de WhatsApp con el mensaje pre-llenado
 * @param {String} phoneNumber - Número de teléfono (formato: 57XXXXXXXXXX)
 * @param {String} businessName - Nombre del negocio
 * @param {String} serviceName - Nombre del servicio
 * @param {String} date - Fecha formateada legible
 * @param {String} time - Hora seleccionada
 * @param {String} customerName - Nombre del cliente
 * @returns {String} Enlace de WhatsApp completo
 */
export const generateWhatsAppLink = (
  phoneNumber,
  businessName,
  serviceName,
  date,
  time,
  customerName
) => {
  // Construir el mensaje
  const message = `Hola ${businessName}, quiero reservar ${serviceName} el ${date} a las ${time}. Mi nombre es ${customerName}.`;
  
  // Codificar el mensaje para URL
  const encodedMessage = encodeURIComponent(message);
  
  // Generar el enlace completo
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};
