import React, { useState, useMemo } from 'react';
import { businessConfig } from './config/businessConfig';
import { generateWhatsAppLink } from './utils/whatsappUtils';
import { formatDateReadable } from './utils/dateUtils';

// Componentes
import Header from './components/Header';
import ServiceSelection from './components/ServiceSelection';
import DateSelection from './components/DateSelection';
import TimeSelection from './components/TimeSelection';
import CustomerNameInput from './components/CustomerNameInput';
import Summary from './components/Summary';
import WhatsAppButton from './components/WhatsAppButton';

/**
 * Componente principal App - Orquesta todo el flujo de reservas
 */
function App() {
  // Estado para cada paso del flujo
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [customerName, setCustomerName] = useState('');

  // Verificar si todos los campos están completos
  const isComplete = useMemo(() => {
    return selectedService && selectedDate && selectedTime && customerName.trim();
  }, [selectedService, selectedDate, selectedTime, customerName]);

  // Generar enlace de WhatsApp
  const whatsappLink = useMemo(() => {
    if (!isComplete) return '#';
    
    return generateWhatsAppLink(
      businessConfig.whatsappNumber,
      businessConfig.name,
      selectedService.name,
      formatDateReadable(selectedDate),
      selectedTime,
      customerName.trim()
    );
  }, [isComplete, selectedService, selectedDate, selectedTime, customerName]);

  return (
    <div className="min-h-screen bg-primary-950 font-body">
      <div className="max-w-6xl mx-auto px-4 py-8 pb-20 lg:pb-8">
        {/* Header con información del negocio */}
        <Header
          name={businessConfig.name}
          description={businessConfig.description}
          location={businessConfig.location}
        />

        <div className="lg:flex lg:gap-8">
          {/* Columna principal con el flujo de reserva */}
          <div className="lg:flex-1">
            {/* Paso 1: Selección de servicio */}
            <ServiceSelection
              services={businessConfig.services}
              selectedService={selectedService}
              onSelect={setSelectedService}
            />

            {/* Paso 2: Selección de fecha */}
            <DateSelection
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
            />

            {/* Paso 3: Selección de hora */}
            <TimeSelection
              businessHours={businessConfig.businessHours}
              slotDuration={businessConfig.slotDuration}
              selectedTime={selectedTime}
              onSelect={setSelectedTime}
            />

            {/* Paso 4: Nombre del cliente */}
            <CustomerNameInput
              value={customerName}
              onChange={setCustomerName}
            />

            {/* Botón de confirmación */}
            <WhatsAppButton
              isComplete={isComplete}
              whatsappLink={whatsappLink}
            />
          </div>

          {/* Columna lateral con el resumen (solo en desktop) */}
          <div className="hidden lg:block lg:w-80">
            <Summary
              selectedService={selectedService}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              customerName={customerName}
            />
          </div>
        </div>

        {/* Resumen móvil (solo visible en móvil) */}
        <div className="lg:hidden">
          <Summary
            selectedService={selectedService}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            customerName={customerName}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
