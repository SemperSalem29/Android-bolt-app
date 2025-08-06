import React, { useState } from 'react';
import { OBDScanner } from './OBDScanner';
import { VINScanner } from './VINScanner';
import { PartsSearch } from './PartsSearch';
import { DiagnosticHistory } from './DiagnosticHistory';
import { ARPartsScanner } from './ARPartsScanner';
import { Scan, Search, ShoppingCart, History, Sparkles, Zap } from 'lucide-react';

export const CustomerPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'obd' | 'vin' | 'parts' | 'ar' | 'history'>('obd');

  const tabs = [
    { id: 'obd', label: 'OBD2 Scanner', icon: Scan, component: OBDScanner },
    { id: 'vin', label: 'VIN Lookup', icon: Search, component: VINScanner },
    { id: 'parts', label: 'Parts Catalog', icon: ShoppingCart, component: PartsSearch },
    { id: 'ar', label: 'AR Scanner', icon: Zap, component: ARPartsScanner },
    { id: 'history', label: 'My History', icon: History, component: DiagnosticHistory },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || OBDScanner;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <Sparkles className="h-6 w-6" />
          <h2 className="text-2xl font-bold">Welcome to DiagPro</h2>
        </div>
        <p className="text-red-100">
          Diagnose your vehicle issues with AI-powered recommendations, scan parts with AR, and find the right parts instantly.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-red-600 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5 inline mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          <ActiveComponent />
        </div>
      </div>
    </div>
  );
};