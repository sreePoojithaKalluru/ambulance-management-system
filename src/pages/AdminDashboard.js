import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('drivers');
  const [drivers, setDrivers] = useState([
    { id: 1, name: 'Rajesh Kumar', phone: '9876543210', ambulanceNo: 'AMB-001', status: 'Active' },
    { id: 2, name: 'Suresh Yadav', phone: '9876543211', ambulanceNo: 'AMB-002', status: 'Active' }
  ]);
  const [doctors, setDoctors] = useState([
    { id: 1, name: 'Dr. Priya Sharma', hospital: 'City Hospital', specialty: 'Emergency Medicine', email: 'priya@cityhospital.com' },
    { id: 2, name: 'Dr. Amit Patel', hospital: 'Metro Hospital', specialty: 'Trauma Care', email: 'amit@metrohospital.com' }
  ]);

  const handleAddDriver = () => {
    const name = prompt('Enter driver name:');
    const phone = prompt('Enter phone number:');
    const ambulanceNo = prompt('Enter ambulance number:');
    if (name && phone && ambulanceNo) {
      setDrivers([...drivers, { id: drivers.length + 1, name, phone, ambulanceNo, status: 'Active' }]);
    }
  };

  const handleAddDoctor = () => {
    const name = prompt('Enter doctor name:');
    const hospital = prompt('Enter hospital name:');
    const specialty = prompt('Enter specialty:');
    const email = prompt('Enter email:');
    if (name && hospital && specialty && email) {
      setDoctors([...doctors, { id: doctors.length + 1, name, hospital, specialty, email }]);
    }
  };

  const handleRemove = (id, type) => {
    if (window.confirm('Are you sure you want to remove this ' + type + '?')) {
      if (type === 'driver') {
        setDrivers(drivers.filter(d => d.id !== id));
      } else {
        setDoctors(doctors.filter(d => d.id !== id));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <h1 className="text-4xl font-bold text-center mb-8">Admin Dashboard</h1>
        
        {/* Tabs */}
        <div className="flex space-x-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab('drivers')}
            className={`px-6 py-3 font-semibold border-b-2 ${
              activeTab === 'drivers' ? 'border-blue-600 text-blue-600' : 'border-transparent'
            }`}
          >
            Drivers ({drivers.length})
          </button>
          <button
            onClick={() => setActiveTab('doctors')}
            className={`px-6 py-3 font-semibold border-b-2 ${
              activeTab === 'doctors' ? 'border-blue-600 text-blue-600' : 'border-transparent'
            }`}
          >
            Doctors ({doctors.length})
          </button>
        </div>

        {/* Driver Management */}
        {activeTab === 'drivers' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Ambulance Drivers</h2>
              <button
                onClick={handleAddDriver}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                + Add Driver
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left">ID</th>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Phone</th>
                    <th className="px-4 py-3 text-left">Ambulance No</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map(driver => (
                    <tr key={driver.id} className="border-b">
                      <td className="px-4 py-3">{driver.id}</td>
                      <td className="px-4 py-3">{driver.name}</td>
                      <td className="px-4 py-3">{driver.phone}</td>
                      <td className="px-4 py-3">{driver.ambulanceNo}</td>
                      <td className="px-4 py-3">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          {driver.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleRemove(driver.id, 'driver')}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Doctor Management */}
        {activeTab === 'doctors' && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Hospital Doctors</h2>
              <button
                onClick={handleAddDoctor}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                + Add Doctor
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left">ID</th>
                    <th className="px-4 py-3 text-left">Name</th>
                    <th className="px-4 py-3 text-left">Hospital</th>
                    <th className="px-4 py-3 text-left">Specialty</th>
                    <th className="px-4 py-3 text-left">Email</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.map(doctor => (
                    <tr key={doctor.id} className="border-b">
                      <td className="px-4 py-3">{doctor.id}</td>
                      <td className="px-4 py-3">{doctor.name}</td>
                      <td className="px-4 py-3">{doctor.hospital}</td>
                      <td className="px-4 py-3">{doctor.specialty}</td>
                      <td className="px-4 py-3">{doctor.email}</td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleRemove(doctor.id, 'doctor')}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded transition"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

