import React from 'react';
import { formatDateReadable, formatPrice } from '../utils/dateUtils';

/**
 * Componente Summary - Muestra el resumen de la reserva como un ticket
 */
const Summary = ({ selectedService, selectedDate, selectedTime, customerName }) => {
  const isComplete = selectedService && selectedDate && selectedTime && customerName;
  
  return (
    <aside className="lg:fixed lg:right-8 lg:top-8 lg:w-80">
      <div
        className={`
          bg-primary-900 border-2 border-primary-700 rounded-lg p-6
          ${isComplete ? 'border-accent-500 shadow-xl' : ''}
          transition-all duration-300
        `}
        aria-live="polite"
        aria-atomic="true"
      >
        <h2 className="text-xl font-semibold text-primary-50 mb-4 font-sans border-b border-primary-700 pb-3">
          Resumen de tu reserva
        </h2>
        
        <div className="space-y-3">
          {/* Servicio */}
          <div className="flex justify-between items-start">
            <span className="text-primary-300 text-sm">Servicio:</span>
            <span className="text-primary-50 font-medium text-right font-body">
              {selectedService ? selectedService.name : '—'}
            </span>
          </div>
          
          {/* Fecha */}
          <div className="flex justify-between items-start">
            <span className="text-primary-300 text-sm">Fecha:</span>
            <span className="text-primary-50 font-medium text-right font-body">
              {selectedDate ? formatDateReadable(selectedDate) : '—'}
            </span>
          </div>
          
          {/* Hora */}
          <div className="flex justify-between items-start">
            <span className="text-primary-300 text-sm">Hora:</span>
            <span className="text-primary-50 font-medium text-right font-body">
              {selectedTime || '—'}
            </span>
          </div>
          
          {/* Nombre */}
          <div className="flex justify-between items-start">
            <span className="text-primary-300 text-sm">Nombre:</span>
            <span className="text-primary-50 font-medium text-right font-body">
              {customerName || '—'}
            </span>
          </div>
          
          {/* Precio total */}
          {selectedService && (
            <div className="flex justify-between items-start pt-3 border-t border-primary-700 mt-3">
              <span className="text-primary-300 text-sm font-semibold">Total:</span>
              <span className="text-accent-400 font-bold text-lg">
                {formatPrice(selectedService.price)}
              </span>
            </div>
          )}
        </div>
        
        {/* Estado de completitud */}
        {!isComplete && (
          <div className="mt-4 p-3 bg-primary-800 rounded-lg">
            <p className="text-primary-300 text-xs text-center">
              Completa todos los pasos para confirmar tu reserva
            </p>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Summary;
