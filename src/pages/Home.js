import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Emergency Ambulance Management</h1>
          <p className="text-xl mb-8">Connecting ambulances, hospitals, and patients for faster emergency response</p>
          <Link 
            to="/login" 
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-5xl mb-4">🚑</div>
              <h3 className="text-2xl font-bold mb-3">For Drivers</h3>
              <p>Find hospitals based on patient condition and check bed availability instantly.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-2xl font-bold mb-3">For Hospitals</h3>
              <p>Manage bed availability and equipment status in real-time.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="text-5xl mb-4">👨‍⚕️</div>
              <h3 className="text-2xl font-bold mb-3">For Admin</h3>
              <p>Manage drivers and doctors, monitor the entire system.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Problem We Solve</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg leading-relaxed mb-6">
              In crowded situations, medical emergencies require immediate ambulance response. 
              However, ambulances may be busy, hospitals may be full, or specific treatments may not be available.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our platform connects ambulance drivers with hospitals to find the best available 
              hospital based on patient condition and real-time bed availability, ensuring patients 
              get the right care at the right time.
            </p>
            <Link 
              to="/about" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold inline-block transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join our platform and help save lives</p>
          <div className="flex justify-center space-x-4">
            <Link 
              to="/login" 
              className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Sign Up Now
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent border-2 border-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

