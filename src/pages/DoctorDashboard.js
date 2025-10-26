import React, { useState } from 'react';

const DoctorDashboard = () => {
  const [beds, setBeds] = useState([
    { id: 1, type: 'General Ward', total: 50, available: 15, occupied: 35 },
    { id: 2, type: 'ICU', total: 20, available: 3, occupied: 17 },
    { id: 3, type: 'Emergency', total: 10, available: 2, occupied: 8 },
    { id: 4, type: 'Pediatric', total: 15, available: 5, occupied: 10 }
  ]);

  const [equipment, setEquipment] = useState([
    { id: 1, name: 'Ventilators', available: 5, inUse: 15, total: 20 },
    { id: 2, name: 'ECG Machines', available: 8, inUse: 2, total: 10 },
    { id: 3, name: 'Defibrillators', available: 6, inUse: 4, total: 10 }
  ]);

  const updateAvailability = (id, type) => {
    if (type === 'bed') {
      const bed = beds.find(b => b.id === id);
      const newAvailable = prompt('Enter available beds:', bed.available);
      const newOccupied = prompt('Enter occupied beds:', bed.occupied);
      if (newAvailable && newOccupied) {
        setBeds(beds.map(b => 
          b.id === id ? { ...b, available: parseInt(newAvailable), occupied: parseInt(newOccupied) } : b
        ));
      }
    } else {
      const eq = equipment.find(e => e.id === id);
      const newAvailable = prompt('Enter available equipment:', eq.available);
      const newInUse = prompt('Enter in-use equipment:', eq.inUse);
      if (newAvailable && newInUse) {
        setEquipment(equipment.map(e => 
          e.id === id ? { ...e, available: parseInt(newAvailable), inUse: parseInt(newInUse) } : e
        ));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <h1 className="text-4xl font-bold text-center mb-8">Hospital Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Stat Cards */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Total Beds Available</h2>
            <p className="text-5xl font-bold text-green-600">
              {beds.reduce((sum, bed) => sum + bed.available, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold mb-4">Bed Occupancy Rate</h2>
            <p className="text-5xl font-bold text-blue-600">
              {Math.round((beds.reduce((sum, bed) => sum + bed.occupied, 0) / beds.reduce((sum, bed) => sum + bed.total, 0)) * 100)}%
            </p>
          </div>
        </div>

        {/* Bed Management */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">Bed Availability</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">Bed Type</th>
                  <th className="px-4 py-3 text-left">Total Beds</th>
                  <th className="px-4 py-3 text-left">Available</th>
                  <th className="px-4 py-3 text-left">Occupied</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {beds.map(bed => (
                  <tr key={bed.id} className="border-b">
                    <td className="px-4 py-3 font-semibold">{bed.type}</td>
                    <td className="px-4 py-3">{bed.total}</td>
                    <td className="px-4 py-3 text-green-600 font-semibold">{bed.available}</td>
                    <td className="px-4 py-3 text-red-600 font-semibold">{bed.occupied}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => updateAvailability(bed.id, 'bed')}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded transition"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Equipment Management */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Equipment Availability</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">Equipment</th>
                  <th className="px-4 py-3 text-left">Total</th>
                  <th className="px-4 py-3 text-left">Available</th>
                  <th className="px-4 py-3 text-left">In Use</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {equipment.map(eq => (
                  <tr key={eq.id} className="border-b">
                    <td className="px-4 py-3 font-semibold">{eq.name}</td>
                    <td className="px-4 py-3">{eq.total}</td>
                    <td className="px-4 py-3 text-green-600 font-semibold">{eq.available}</td>
                    <td className="px-4 py-3 text-red-600 font-semibold">{eq.inUse}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => updateAvailability(eq.id, 'equipment')}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded transition"
                      >
                        Update
                      </button>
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

export default DoctorDashboard;

