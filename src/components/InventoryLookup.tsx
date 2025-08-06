import React, { useState } from 'react';
import { Search, Package, MapPin, Truck, AlertTriangle } from 'lucide-react';

export const InventoryLookup: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const mockInventory = [
    {
      partNumber: 'DG1363',
      name: 'Duralast Gold Brake Pads',
      category: 'Brakes',
      currentStock: 3,
      minStock: 5,
      maxStock: 20,
      cost: 35.99,
      price: 49.99,
      location: 'A12-B3',
      lastOrdered: '2024-01-10',
      supplier: 'AutoZone Distribution'
    },
    {
      partNumber: 'VV966',
      name: 'Valvoline MaxLife Motor Oil',
      category: 'Engine',
      currentStock: 12,
      minStock: 8,
      maxStock: 30,
      cost: 18.99,
      price: 24.99,
      location: 'C5-A1',
      lastOrdered: '2024-01-12',
      supplier: 'Valvoline'
    },
    {
      partNumber: 'CA10171',
      name: 'STP Air Filter',
      category: 'Filters',
      currentStock: 0,
      minStock: 6,
      maxStock: 25,
      cost: 8.99,
      price: 12.99,
      location: 'B8-C2',
      lastOrdered: '2024-01-08',
      supplier: 'STP'
    }
  ];

  const getStockStatus = (current: number, min: number) => {
    if (current === 0) return { status: 'out', color: 'text-red-600 bg-red-50', label: 'OUT OF STOCK' };
    if (current <= min) return { status: 'low', color: 'text-orange-600 bg-orange-50', label: 'LOW STOCK' };
    return { status: 'good', color: 'text-green-600 bg-green-50', label: 'IN STOCK' };
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by part number, name, or category..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockInventory.map(item => {
          const stockInfo = getStockStatus(item.currentStock, item.minStock);
          
          return (
            <div key={item.partNumber} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <Package className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">#{item.partNumber}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockInfo.color}`}>
                  {stockInfo.label}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Stock:</span>
                  <span className="font-medium text-gray-900">{item.currentStock} units</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Location:</span>
                  <span className="font-medium text-gray-900">{item.location}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cost / Retail:</span>
                  <span className="font-medium text-gray-900">
                    ${item.cost} / ${item.price}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Category:</span>
                  <span className="font-medium text-gray-900">{item.category}</span>
                </div>

                {/* Stock Level Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Stock Level</span>
                    <span>{item.currentStock}/{item.maxStock}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        stockInfo.status === 'out' ? 'bg-red-500' :
                        stockInfo.status === 'low' ? 'bg-orange-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.max((item.currentStock / item.maxStock) * 100, 3)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg text-sm hover:bg-blue-700 transition-colors">
                    Reorder
                  </button>
                  <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                    Details
                  </button>
                </div>

                {stockInfo.status === 'out' && (
                  <div className="mt-3 flex items-center space-x-2 text-xs text-red-600">
                    <AlertTriangle className="h-3 w-3" />
                    <span>Last ordered: {item.lastOrdered}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">247</div>
          <div className="text-sm text-gray-600">Total SKUs</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-red-600">12</div>
          <div className="text-sm text-gray-600">Out of Stock</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-orange-600">18</div>
          <div className="text-sm text-gray-600">Low Stock</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">217</div>
          <div className="text-sm text-gray-600">Well Stocked</div>
        </div>
      </div>
    </div>
  );
};