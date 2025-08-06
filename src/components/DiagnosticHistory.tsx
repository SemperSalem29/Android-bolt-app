import React from 'react';
import { Clock, Car, AlertTriangle, CheckCircle, Download } from 'lucide-react';

export const DiagnosticHistory: React.FC = () => {
  const mockHistory = [
    {
      id: 1,
      date: '2024-01-15',
      vehicle: '2018 Honda Civic',
      vin: '2HGFC2F59JH123456',
      codes: ['P0300', 'P0171'],
      status: 'resolved',
      partsOrdered: ['Spark Plugs', 'Air Filter'],
      totalCost: 127.48
    },
    {
      id: 2,
      date: '2024-01-08',
      vehicle: '2018 Honda Civic',
      vin: '2HGFC2F59JH123456',
      codes: ['P0420'],
      status: 'pending',
      partsOrdered: [],
      totalCost: 0
    },
    {
      id: 3,
      date: '2023-12-22',
      vehicle: '2018 Honda Civic',
      vin: '2HGFC2F59JH123456',
      codes: ['B0001'],
      status: 'resolved',
      partsOrdered: ['Brake Pads'],
      totalCost: 89.99
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-orange-600 bg-orange-50';
      case 'in-progress': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return CheckCircle;
      case 'pending': return Clock;
      case 'in-progress': return AlertTriangle;
      default: return Clock;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">8</div>
              <div className="text-sm text-gray-600">Total Scans</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-full">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">6</div>
              <div className="text-sm text-gray-600">Issues Resolved</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-2 rounded-full">
              <Car className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">$315</div>
              <div className="text-sm text-gray-600">Parts Purchased</div>
            </div>
          </div>
        </div>
      </div>

      {/* Diagnostic History */}
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Diagnostic History</h3>
            <button className="flex items-center space-x-2 text-red-600 hover:text-red-700">
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {mockHistory.map(scan => {
            const StatusIcon = getStatusIcon(scan.status);
            return (
              <div key={scan.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="bg-gray-100 p-2 rounded-full">
                      <Car className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-3 mb-1">
                        <h4 className="font-medium text-gray-900">{scan.vehicle}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(scan.status)}`}>
                          {scan.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">VIN: {scan.vin}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{new Date(scan.date).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{scan.codes.length} code{scan.codes.length > 1 ? 's' : ''}: {scan.codes.join(', ')}</span>
                      </div>
                      {scan.partsOrdered.length > 0 && (
                        <div className="mt-2">
                          <span className="text-sm text-gray-600">Parts ordered: </span>
                          <span className="text-sm font-medium text-gray-900">
                            {scan.partsOrdered.join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center space-x-2 mb-2">
                      <StatusIcon className="h-4 w-4 text-gray-600" />
                    </div>
                    {scan.totalCost > 0 && (
                      <div className="text-lg font-semibold text-gray-900">
                        ${scan.totalCost.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};