import React from 'react';
import { getNext7Days, formatDateShort, isToday } from '../utils/dateUtils';

/**
 * Componente DateSelection - Muestra los próximos 7 días como botones
 */
const DateSelection = ({ selectedDate, onSelect }) => {
  const dates = getNext7Days();
  
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-primary-50 mb-4 font-sans">
        Paso 2: Elige la fecha
      </h2>
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
        {dates.map((date, index) => {
          const dateKey = date.toDateString();
          const isSelected = selectedDate?.toDateString() === dateKey;
          const today = isToday(date);
          
          return (
            <button
              key={index}
              onClick={() => onSelect(date)}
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
              aria-label={`${formatDateShort(date)}${today ? ' (hoy)' : ''}`}
              type="button"
            >
              <div className="text-xs text-primary-300 capitalize mb-1">
                {formatDateShort(date).split(' ')[0]}
              </div>
              <div className="text-lg font-bold text-primary-50">
                {formatDateShort(date).split(' ')[1]}
              </div>
              {today && (
                <div className="text-xs text-accent-400 mt-1">Hoy</div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default DateSelection;
