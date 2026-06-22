import React from 'react';
import { formatPrice } from '../utils/dateUtils';

/**
 * Componente ServiceSelection - Muestra las tarjetas de servicios
 */
const ServiceSelection = ({ services, selectedService, onSelect }) => {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-primary-50 mb-4 font-sans">
        Paso 1: Elige tu servicio
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {services.map((service) => {
          const isSelected = selectedService?.id === service.id;
          
          return (
            <button
              key={service.id}
              onClick={() => onSelect(service)}
              className={`
                p-4 rounded-lg border-2 transition-all duration-200 text-left
                focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 focus:ring-offset-primary-950
                ${
                  isSelected
                    ? 'border-accent-500 bg-primary-800 shadow-lg'
                    : 'border-primary-700 bg-primary-900 hover:border-primary-600 hover:bg-primary-800'
                }
              `}
              aria-pressed={isSelected}
              type="button"
            >
              <h3 className="font-semibold text-primary-50 mb-1 font-body">
                {service.name}
              </h3>
              <div className="flex justify-between items-center text-sm">
                <span className="text-primary-300">{service.duration} min</span>
                <span className="font-bold text-accent-400">{formatPrice(service.price)}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceSelection;
