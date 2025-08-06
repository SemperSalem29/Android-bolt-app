import React, { useState } from 'react';
import { Camera, Search, Car, Calendar, Wrench, Info } from 'lucide-react';

export const VINScanner: React.FC = () => {
  const [vin, setVin] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const mockVehicleInfo = {
    year: '2018',
    make: 'Honda',
    model: 'Civic',
    trim: 'EX',
    engine: '1.5L Turbo 4-Cylinder',
    transmission: 'CVT Automatic',
    vin: '2HGFC2F59JH123456',
    recalls: 2,
    maintenanceItems: [
      { item: 'Engine Oil', nextDue: '3,000 miles', status: 'due' },
      { item: 'Air Filter', nextDue: '7,500 miles', status: 'good' },
      { item: 'Brake Pads', nextDue: '15,000 miles', status: 'good' }
    ]
  };

  const handleVinLookup = () => {
    if (vin.length === 17) {
      setIsLoading(true);
      setTimeout(() => {
        setVehicleInfo(mockVehicleInfo);
        setIsLoading(false);
      }, 2000);
    }
  };

  const getMaintenanceColor = (status: string) => {
    switch (status) {
      case 'due': return 'text-red-600 bg-red-50';
      case 'soon': return 'text-orange-600 bg-orange-50';
      case 'good': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* VIN Input */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Search className="h-6 w-6 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">Vehicle Identification</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter VIN Number
            </label>
            <div className="flex space-x-3">
              <input
                type="text"
                value={vin}
                onChange={(e) => setVin(e.target.value.toUpperCase())}
                placeholder="Enter 17-character VIN"
                maxLength={17}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 font-mono text-sm"
              />
              <button className="bg-gray-100 text-gray-600 px-4 py-3 rounded-lg hover:bg-gray-200 transition-colors">
                <Camera className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {vin.length}/17 characters • Try scanning with your camera or type manually
            </p>
          </div>

          <button
            onClick={handleVinLookup}
            disabled={vin.length !== 17 || isLoading}
            className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Looking up vehicle...' : 'Lookup Vehicle'}
          </button>
        </div>
      </div>

      {/* Vehicle Information */}
      {vehicleInfo && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-red-100 p-2 rounded-full">
                <Car className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {vehicleInfo.year} {vehicleInfo.make} {vehicleInfo.model}
                </h3>
                <p className="text-gray-600">{vehicleInfo.trim} • VIN: {vehicleInfo.vin}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Wrench className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Engine</span>
                </div>
                <p className="text-gray-700">{vehicleInfo.engine}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-900">Transmission</span>
                </div>
                <p className="text-gray-700">{vehicleInfo.transmission}</p>
              </div>
            </div>

            {vehicleInfo.recalls > 0 && (
              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Info className="h-5 w-5 text-yellow-600" />
                  <span className="font-medium text-yellow-900">
                    {vehicleInfo.recalls} Active Recall{vehicleInfo.recalls > 1 ? 's' : ''}
                  </span>
                </div>
                <p className="text-yellow-700 text-sm mt-1">
                  Check with your dealer for recall information and free repairs.
                </p>
              </div>
            )}
          </div>

          {/* Maintenance Schedule */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Schedule</h4>
            <div className="space-y-3">
              {vehicleInfo.maintenanceItems.map((item: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-medium text-gray-900">{item.item}</span>
                    <p className="text-sm text-gray-600">Next due in {item.nextDue}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getMaintenanceColor(item.status)}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};