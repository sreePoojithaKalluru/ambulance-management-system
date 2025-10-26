import React, { useState } from 'react';

const DriverDashboard = () => {
  const [patientCondition, setPatientCondition] = useState('');

  const hospitals = [
    { 
      id: 1, 
      name: 'City Hospital', 
      specialty: 'General & Emergency', 
      beds: { general: 15, icu: 3, emergency: 2 },
      phone: '123-456-7890',
      distance: '2.5 km'
    },
    { 
      id: 2, 
      name: 'Metro Hospital', 
      specialty: 'Trauma & Orthopedic', 
      beds: { general: 10, icu: 5, emergency: 1 },
      phone: '123-456-7891',
      distance: '4.2 km'
    },
    { 
      id: 3, 
      name: 'Care Hospital', 
      specialty: 'Pediatric & Cardiac', 
      beds: { general: 8, icu: 2, emergency: 3 },
      phone: '123-456-7892',
      distance: '3.8 km'
    }
  ];

  const [bookings] = useState([
    { id: 1, hospital: 'City Hospital', patient: 'Fracture Leg', time: '10:30 AM', status: 'Active' },
    { id: 2, hospital: 'Metro Hospital', patient: 'Head Injury', time: '09:15 AM', status: 'Completed' }
  ]);

  const recommendedHospitals = patientCondition 
    ? hospitals.filter(h => 
        patientCondition.toLowerCase().includes('leg') || 
        patientCondition.toLowerCase().includes('fracture')
          ? h.specialty.includes('Orthopedic')
          : hospitals
      )
    : hospitals;

  const handleBookSlot = (hospital) => {
    alert(`Booking confirmed at ${hospital.name}!\nPlease proceed to the hospital with the patient.`);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold text-center mb-8">Driver Dashboard</h1>
        
        {/* Patient Condition Input */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Enter Patient Condition</h2>
          <div className="flex gap-4">
            <input
              type="text"
              value={patientCondition}
              onChange={(e) => setPatientCondition(e.target.value)}
              placeholder="e.g., Leg fracture, Head injury, Chest pain"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
              Search Hospital
            </button>
          </div>
        </div>

        {/* Available Hospitals */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Available Hospitals</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendedHospitals.map(hospital => (
              <div key={hospital.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                <h3 className="text-xl font-bold mb-3">{hospital.name}</h3>
                <p className="text-gray-600 mb-2">📍 {hospital.distance} away</p>
                <p className="text-gray-700 mb-2">🏥 Specialty: {hospital.specialty}</p>
                
                {/* Bed Availability */}
                <div className="mb-4">
                  <p className="font-semibold mb-2">Bed Availability:</p>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span>General:</span>
                      <span className={hospital.beds.general > 5 ? 'text-green-600 font-semibold' : 'text-orange-600 font-semibold'}>
                        {hospital.beds.general} available
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>ICU:</span>
                      <span className={hospital.beds.icu > 2 ? 'text-green-600 font-semibold' : 'text-orange-600 font-semibold'}>
                        {hospital.beds.icu} available
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Emergency:</span>
                      <span className={hospital.beds.emergency > 1 ? 'text-green-600 font-semibold' : 'text-orange-600 font-semibold'}>
                        {hospital.beds.emergency} available
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleBookSlot(hospital)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                  >
                    Book Slot
                  </button>
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition">
                    📞 {hospital.phone}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking History */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Your Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">Hospital</th>
                  <th className="px-4 py-3 text-left">Patient Condition</th>
                  <th className="px-4 py-3 text-left">Time</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id} className="border-b">
                    <td className="px-4 py-3">{booking.hospital}</td>
                    <td className="px-4 py-3">{booking.patient}</td>
                    <td className="px-4 py-3">{booking.time}</td>
                    <td className="px-4 py-3">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        booking.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;

