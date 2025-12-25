import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  const features = [
    {
      icon: '🏥',
      title: 'Expert Doctors',
      description: 'Access to experienced doctors across 15+ specializations',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '⚡',
      title: 'Quick Booking',
      description: 'Book appointments in less than 2 minutes',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: '🔒',
      title: 'Secure & Private',
      description: 'Your health data is encrypted and protected',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '📱',
      title: '24/7 Access',
      description: 'Manage appointments anytime, anywhere',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: '💊',
      title: 'E-Prescriptions',
      description: 'Get digital prescriptions instantly',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: '📊',
      title: 'Health Records',
      description: 'Track your complete medical history',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  const stats = [
    { number: '500+', label: 'Doctors', icon: '👨‍⚕️' },
    { number: '10k+', label: 'Patients', icon: '🏥' },
    { number: '50k+', label: 'Appointments', icon: '📅' },
    { number: '98%', label: 'Satisfaction', icon: '⭐' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-10"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="fade-in">
              <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                🎉 Healthcare Made Simple
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Health,
                <span className="gradient-text block">Our Priority</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Book appointments with top doctors instantly. Experience healthcare that's fast, convenient, and built around you.
              </p>
              <div className="flex flex-wrap gap-4">
                {!user ? (
                  <>
                    <Link to="/register" className="btn-primary text-lg">
                      Get Started Free →
                    </Link>
                    <Link to="/login" className="btn-secondary text-lg">
                      Sign In
                    </Link>
                  </>
                ) : (
                  <Link to="/dashboard" className="btn-primary text-lg">
                    Go to Dashboard →
                    </Link>
                )}
              </div>
            </div>

            {/* Right Content - Illustration */}
            <div className="relative slide-in">
              <div className="glass rounded-3xl p-8 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                      👨‍⚕️
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Dr. Sarah Johnson</h3>
                      <p className="text-blue-200">Cardiologist</p>
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Next Available</span>
                      <span className="text-green-300 text-sm">● Online</span>
                    </div>
                    <p className="font-bold text-lg">Today, 3:00 PM</p>
                  </div>
                  <button className="w-full bg-white text-blue-600 py-3 rounded-xl font-semibold hover:shadow-xl transition-all">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="glass rounded-2xl p-6 text-center card-hover">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold gradient-text mb-1">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">MediCare?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine cutting-edge technology with compassionate care to deliver the best healthcare experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                Join thousands of satisfied patients experiencing modern healthcare
              </p>
              {!user && (
                <Link to="/register" className="btn-primary text-lg inline-block">
                  Create Free Account →
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
