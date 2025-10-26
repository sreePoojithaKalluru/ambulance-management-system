import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">About Us</h1>
        
        <div className="space-y-6 mb-10">
          <p className="text-lg leading-relaxed">
            The Ambulance Management System is a comprehensive platform designed to streamline 
            emergency medical services by connecting ambulance drivers, hospitals, and administrators.
          </p>
          
          <h2 className="text-3xl font-bold mt-8 mb-4">Our Mission</h2>
          <p className="text-lg leading-relaxed">
            To ensure that patients receive timely and appropriate medical care by providing a seamless 
            communication platform between ambulances and hospitals.
          </p>
          
          <h2 className="text-3xl font-bold mt-8 mb-4">Key Features</h2>
          <ul className="list-disc list-inside space-y-3 text-lg">
            <li>Real-time bed availability tracking</li>
            <li>Ambulance and driver management</li>
            <li>Hospital and doctor management</li>
            <li>Patient condition-based hospital routing</li>
            <li>Centralized admin dashboard</li>
          </ul>
          
          <h2 className="text-3xl font-bold mt-8 mb-4">How It Works</h2>
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">1. Account Creation</h3>
              <p>Drivers, doctors, and admins create accounts with their specific roles.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">2. Hospital Management</h3>
              <p>Doctors update bed availability and equipment status in real-time.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">3. Emergency Response</h3>
              <p>Ambulance drivers find appropriate hospitals based on patient condition.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">4. Booking</h3>
              <p>Drivers book hospital slots and transport patients to the right facility.</p>
            </div>
          </div>
          
          <h2 className="text-3xl font-bold mt-8 mb-4">Benefits</h2>
          <ul className="list-disc list-inside space-y-3 text-lg">
            <li>Reduced response time for emergency services</li>
            <li>Optimal resource utilization</li>
            <li>Better coordination between ambulances and hospitals</li>
            <li>Real-time visibility of healthcare resources</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;

