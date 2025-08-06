import React, { useState } from 'react';
import { Bluetooth, Wifi, AlertTriangle, CheckCircle, Clock, Play, RefreshCw } from 'lucide-react';

export const OBDScanner: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [diagnosticCodes, setDiagnosticCodes] = useState<any[]>([]);

  const mockDiagnosticCodes = [
    {
      code: 'P0300',
      description: 'Random/Multiple Cylinder Misfire Detected',
      severity: 'high',
      possibleCauses: ['Faulty spark plugs', 'Clogged fuel injectors', 'Low compression'],
      aiRecommendation: 'Start by checking spark plugs and ignition coils. This is often the most common cause.'
    },
    {
      code: 'P0171',
      description: 'System Too Lean (Bank 1)',
      severity: 'medium',
      possibleCauses: ['Vacuum leak', 'Faulty MAF sensor', 'Clogged air filter'],
      aiRecommendation: 'Check for vacuum leaks first, then inspect the MAF sensor and air filter.'
    }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setDiagnosticCodes(mockDiagnosticCodes);
      setIsScanning(false);
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-orange-600 bg-orange-50';
      case 'low': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full ${isConnected ? 'bg-green-100' : 'bg-gray-200'}`}>
              <Bluetooth className={`h-5 w-5 ${isConnected ? 'text-green-600' : 'text-gray-500'}`} />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">OBD2 Connection</h3>
              <p className="text-sm text-gray-500">
                {isConnected ? 'Connected to OBD2 adapter' : 'Not connected'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsConnected(!isConnected)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isConnected
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isConnected ? 'Disconnect' : 'Connect'}
          </button>
        </div>
      </div>

      {/* Scan Controls */}
      {isConnected && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Vehicle Diagnostics</h3>
              <p className="text-gray-600">Scan your vehicle for diagnostic trouble codes</p>
            </div>
            <button
              onClick={handleScan}
              disabled={isScanning}
              className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="h-5 w-5 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <>
                  <Play className="h-5 w-5" />
                  <span>Start Scan</span>
                </>
              )}
            </button>
          </div>

          {/* Scanning Progress */}
          {isScanning && (
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-3">
                <RefreshCw className="h-5 w-5 text-blue-600 animate-spin" />
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-blue-600 font-medium">Scanning vehicle systems...</span>
                    <span className="text-blue-500">67%</span>
                  </div>
                  <div className="w-full bg-blue-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: '67%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Diagnostic Results */}
      {diagnosticCodes.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Diagnostic Codes Found</h3>
          {diagnosticCodes.map((code, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-6 w-6 text-orange-500" />
                  <div>
                    <h4 className="font-semibold text-gray-900">{code.code}</h4>
                    <p className="text-gray-600">{code.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(code.severity)}`}>
                  {code.severity.toUpperCase()}
                </span>
              </div>

              {/* AI Recommendation */}
              <div className="bg-green-50 rounded-lg p-4 mb-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h5 className="font-medium text-green-900">AI Recommendation</h5>
                    <p className="text-green-700 text-sm mt-1">{code.aiRecommendation}</p>
                  </div>
                </div>
              </div>

              {/* Possible Causes */}
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Possible Causes:</h5>
                <ul className="space-y-1">
                  {code.possibleCauses.map((cause: string, causeIndex: number) => (
                    <li key={causeIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                      {cause}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex space-x-3">
                <button className="flex-1 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors">
                  Find Parts
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  Get Repair Guide
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};