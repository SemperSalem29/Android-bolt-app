import React, { useState } from 'react';
import { CustomerPortal } from './components/CustomerPortal';
import { EmployeePortal } from './components/EmployeePortal';
import { Car, Users } from 'lucide-react';

function App() {
  const [userType, setUserType] = useState<'customer' | 'employee'>('customer');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-red-600 p-2 rounded-lg">
                <Car className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AutoZone DiagPro</h1>
                <p className="text-xs text-gray-500">AI-Powered Vehicle Diagnostics</p>
              </div>
            </div>
            
            {/* User Type Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setUserType('customer')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  userType === 'customer'
                    ? 'bg-white text-red-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Car className="h-4 w-4 inline mr-2" />
                Customer
              </button>
              <button
                onClick={() => setUserType('employee')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  userType === 'employee'
                    ? 'bg-white text-red-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="h-4 w-4 inline mr-2" />
                Employee
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {userType === 'customer' ? <CustomerPortal /> : <EmployeePortal />}
      </main>
    </div>
  );
}

export default App;