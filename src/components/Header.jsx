import React from 'react';

/**
 * Componente Header - Muestra la información del negocio
 */
const Header = ({ name, description, location }) => {
  return (
    <header className="text-center mb-8">
      <h1 className="text-3xl md:text-4xl font-bold font-sans text-primary-50 mb-2">
        {name}
      </h1>
      <p className="text-primary-200 text-sm md:text-base mb-1">{description}</p>
      <p className="text-primary-300 text-xs md:text-sm flex items-center justify-center gap-1">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        {location}
      </p>
    </header>
  );
};

export default Header;
