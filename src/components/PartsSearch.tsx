import React, { useState } from 'react';
import { Search, Filter, MapPin, Star, ShoppingCart, Truck } from 'lucide-react';

export const PartsSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Parts' },
    { id: 'engine', name: 'Engine' },
    { id: 'brakes', name: 'Brakes' },
    { id: 'electrical', name: 'Electrical' },
    { id: 'suspension', name: 'Suspension' },
    { id: 'filters', name: 'Filters' }
  ];

  const mockParts = [
    {
      id: 1,
      name: 'Duralast Gold Brake Pads',
      partNumber: 'DG1363',
      price: 49.99,
      rating: 4.5,
      reviews: 127,
      inStock: true,
      storeStock: 3,
      image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      compatibility: '2018 Honda Civic',
      description: 'Premium ceramic brake pads with superior stopping power'
    },
    {
      id: 2,
      name: 'Valvoline MaxLife Motor Oil',
      partNumber: 'VV966',
      price: 24.99,
      rating: 4.8,
      reviews: 89,
      inStock: true,
      storeStock: 12,
      image: 'https://images.pexels.com/photos/4489702/pexels-photo-4489702.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      compatibility: '2018 Honda Civic',
      description: '5W-30 Full Synthetic Motor Oil, 5 Quart'
    },
    {
      id: 3,
      name: 'STP Air Filter',
      partNumber: 'CA10171',
      price: 12.99,
      rating: 4.3,
      reviews: 245,
      inStock: false,
      storeStock: 0,
      image: 'https://images.pexels.com/photos/4489734/pexels-photo-4489734.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      compatibility: '2018 Honda Civic',
      description: 'High-flow air filter for improved engine performance'
    }
  ];

  const filteredParts = mockParts.filter(part => 
    part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    part.partNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search parts by name or part number..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            
            <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4" />
              <span>More Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Vehicle Context */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-3">
          <MapPin className="h-5 w-5 text-blue-600" />
          <div>
            <span className="font-medium text-blue-900">Showing parts for: 2018 Honda Civic</span>
            <p className="text-blue-700 text-sm">Store #1234 - Main Street • 2.3 miles away</p>
          </div>
        </div>
      </div>

      {/* Parts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredParts.map(part => (
          <div key={part.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex space-x-4">
                <img 
                  src={part.image} 
                  alt={part.name}
                  className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 truncate">{part.name}</h3>
                      <p className="text-sm text-gray-600">Part #: {part.partNumber}</p>
                      <p className="text-xs text-gray-500 mt-1">{part.compatibility}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-gray-900">${part.price}</div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{part.rating} ({part.reviews})</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mt-2">{part.description}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      {part.inStock ? (
                        <>
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm text-green-700">
                            {part.storeStock} in stock
                          </span>
                        </>
                      ) : (
                        <>
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <span className="text-sm text-red-700">Out of stock</span>
                        </>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button 
                        disabled={!part.inStock}
                        className="flex items-center space-x-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                  
                  {!part.inStock && (
                    <div className="mt-3 text-xs text-gray-500 flex items-center space-x-1">
                      <Truck className="h-3 w-3" />
                      <span>Available for delivery in 2-3 days</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};