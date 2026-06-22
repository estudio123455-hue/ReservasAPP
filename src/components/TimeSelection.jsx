import React from 'react';
import { generateTimeSlots } from '../utils/dateUtils';

/**
 * Componente TimeSelection - Muestra las franjas horarias disponibles
 */
const TimeSelection = ({ businessHours, slotDuration, selectedTime, onSelect }) => {
  const timeSlots = generateTimeSlots(
    businessHours.start,
    businessHours.end,
    slotDuration
  );
  
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-primary-50 mb-4 font-sans">
        Paso 3: Elige la hora
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2">
        {timeSlots.map((time) => {
          const isSelected = selectedTime === time;
          
          return (
            <button
              key={time}
              onClick={() => onSelect(time)}
              className={`
                p-3 rounded-lg border-2 transition-all duration-200 text-center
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
              <span className="text-primary-50 font-medium font-body">{time}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default TimeSelection;
