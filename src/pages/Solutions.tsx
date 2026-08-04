import { Sun, Zap, Shield, Home, Building2, Car, Factory } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Solutions() {
  const solutions = [
    {
      icon: Sun,
      title: 'Solar + Storage',
      description: 'Store solar energy for evening use, maximize self-consumption, and reduce electricity bills by up to 50%.',
      benefits: ['80%+ self-consumption rate', 'Net metering compatible', 'Time-of-use optimization'],
      color: 'blue',
    },
    {
      icon: Shield,
      title: 'Backup Power',
      description: 'Protect your home or business during power outages with automatic switchover in milliseconds.',
      benefits: ['Instant backup activation', 'Essential load priority', 'Multi-day backup capability'],
      color: 'green',
    },
    {
      icon: Zap,
      title: 'Peak Shaving',
      description: 'Reduce demand charges for commercial and industrial customers by discharging during peak hours.',
      benefits: ['40%+ demand charge reduction', 'Smart load management', 'Cost optimization'],
      color: 'blue',
    },
    {
      icon: Factory,
      title: 'Off-Grid Living',
      description: 'Complete energy independence with solar + storage systems for remote locations.',
      benefits: ['100% energy independence', 'Remote monitoring', 'Scalable capacity'],
      color: 'green',
    },
  ];

  const applications = [
    {
      icon: Home,
      title: 'Residential',
      description: 'Power your home with clean energy, reduce electricity costs, and protect against outages.',
      systems: ['HES-5', 'HES-10', 'HES-15'],
    },
    {
      icon: Building2,
      title: 'Commercial',
      description: 'Reduce operating costs, improve reliability, and meet sustainability goals for businesses.',
      systems: ['CES-20', 'CES-50'],
    },
    {
      icon: Car,
      title: 'EV Charging',
      description: 'Integrate with electric vehicle charging for smart energy management and cost savings.',
      systems: ['HES-10', 'HES-15', 'CES-20'],
    },
  ];

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Energy Storage Solutions
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive solutions for homes, businesses, and industrial applications. Our smart BMS technology ensures optimal performance and reliability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-tech-dark to-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution) => (
              <div
                key={solution.title}
                className={`card-hover flex gap-6 p-8 ${
                  solution.color === 'green' ? 'border-tech-green/30 hover:border-tech-green' : ''
                }`}
              >
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  solution.color === 'green' 
                    ? 'bg-gradient-to-br from-tech-green/20 to-tech-green/5' 
                    : 'bg-gradient-to-br from-tech-blue/20 to-tech-blue/5'
                }`}>
                  <solution.icon className={`w-10 h-10 ${
                    solution.color === 'green' ? 'text-tech-green' : 'text-tech-blue'
                  }`} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">{solution.title}</h3>
                  <p className="text-gray-400 mb-4">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          solution.color === 'green' ? 'bg-tech-green' : 'bg-tech-blue'
                        }`} />
                        <span className="text-gray-300 text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/products" className={`inline-flex items-center gap-2 mt-4 text-sm font-medium ${
                    solution.color === 'green' ? 'text-tech-green' : 'text-tech-blue'
                  } hover:underline`}>
                    Explore Products
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
              Applications
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our energy storage systems are designed for a wide range of applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {applications.map((app) => (
              <div key={app.title} className="card text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <app.icon className="w-8 h-8 text-tech-blue" />
                </div>
                <h3 className="font-semibold text-white text-xl mb-3">{app.title}</h3>
                <p className="text-gray-400 mb-6">{app.description}</p>
                <div className="border-t border-white/10 pt-6">
                  <p className="text-gray-500 text-sm mb-3">Recommended Systems</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {app.systems.map((system) => (
                      <span key={system} className="px-3 py-1 bg-tech-blue/10 text-tech-blue text-xs font-medium rounded-full">
                        {system}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-tech-blue/20 via-tech-dark to-tech-green/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
            Not Sure Which Solution Fits Your Needs?
          </h2>
          <p className="text-gray-400 mb-10">
            Our team of energy storage experts can help you design the perfect system for your home or business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
              Explore Products
            </Link>
            <Link to="/about" className="btn-secondary inline-flex items-center justify-center gap-2">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
