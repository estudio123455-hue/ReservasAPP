import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah M.',
      location: 'Tarrytown',
      text: 'Summit Air saved us during the Texas heat wave! They came out the same day and had our AC running in under an hour. Professional, fair pricing, and incredibly friendly.',
    },
    {
      name: 'Michael R.',
      location: 'Round Rock',
      text: 'Best HVAC company in Austin, hands down. They installed our new furnace and the process was seamless from start to finish. Highly recommend!',
    },
    {
      name: 'Jennifer L.',
      location: 'Westlake',
      text: 'I\'ve been using Summit for years for maintenance. They\'re always on time, thorough, and never try to upsell me on things I don\'t need. Trustworthy and reliable.',
    },
  ];

  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Real reviews from satisfied Austin homeowners
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-primary-50 rounded-lg p-6 border border-primary-100"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-accent-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-primary-700 mb-4 italic">"{testimonial.text}"</p>
              <div className="text-sm">
                <p className="font-semibold text-primary-900">{testimonial.name}</p>
                <p className="text-primary-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
