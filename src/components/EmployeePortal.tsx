import React, { useState } from 'react';
import { InventoryLookup } from './InventoryLookup';
import { CustomerAssistant } from './CustomerAssistant';
import { RepairDatabase } from './RepairDatabase';
import { Analytics } from './Analytics';
import { Package, Users, Wrench, BarChart3, TrendingUp } from 'lucide-react';

export const EmployeePortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'inventory' | 'assist' | 'repairs' | 'analytics'>('inventory');

  const tabs = [
    { id: 'inventory', label: 'Inventory', icon: Package, component: InventoryLookup },
    { id: 'assist', label: 'Customer Assistant', icon: Users, component: CustomerAssistant },
    { id: 'repairs', label: 'Repair Database', icon: Wrench, component: RepairDatabase },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, component: Analytics },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || InventoryLookup;

  return (
    <div className="space-y-6">
      {/* Employee Dashboard Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="h-6 w-6" />
              <h2 className="text-2xl font-bold">Employee Dashboard</h2>
            </div>
            <p className="text-blue-100">
              Access inventory, assist customers, and manage repair recommendations.
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">157</div>
            <div className="text-blue-100 text-sm">Parts Sold Today</div>
          </div>
        </div>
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
                      ? 'border-blue-600 text-blue-600'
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