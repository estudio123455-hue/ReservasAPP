import React from 'react';

const ServiceArea = () => {
  const neighborhoods = [
    'Downtown Austin',
    'South Austin',
    'North Austin',
    'Westlake',
    'Tarrytown',
    'Round Rock',
    'Cedar Park',
    'Leander',
    'Pflugerville',
    'Georgetown',
    'Buda',
    'Kyle',
  ];

  return (
    <section className="py-16 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">
            Service Area
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Proudly serving Austin and surrounding communities
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {neighborhoods.map((neighborhood, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 text-center border border-primary-200"
            >
              <svg className="w-5 h-5 text-accent-600 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium text-primary-900">{neighborhood}</span>
            </div>
          ))}
        </div>
        
        <p className="text-center text-primary-600 mt-8">
          Don't see your area? Call us at <a href="tel:5125550199" className="text-accent-600 font-semibold hover:underline">(512) 555-0199</a> to check availability.
        </p>
      </div>
    </section>
  );
};

export default ServiceArea;
