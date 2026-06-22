import React from 'react';

/**
 * Componente CustomerNameInput - Campo para ingresar el nombre del cliente
 */
const CustomerNameInput = ({ value, onChange }) => {
  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold text-primary-50 mb-4 font-sans">
        Paso 4: Tu nombre
      </h2>
      <div>
        <label htmlFor="customerName" className="sr-only">
          Ingresa tu nombre completo
        </label>
        <input
          id="customerName"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escribe tu nombre completo"
          className="
            w-full p-4 rounded-lg border-2 border-primary-700 bg-primary-900
            text-primary-50 placeholder-primary-400
            focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-accent-500
            transition-all duration-200 font-body
          "
          autoComplete="name"
        />
      </div>
    </section>
  );
};

export default CustomerNameInput;
