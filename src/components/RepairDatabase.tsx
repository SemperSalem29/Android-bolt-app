import React, { useState } from 'react';
import { Search, Book, Star, ThumbsUp, Eye } from 'lucide-react';

export const RepairDatabase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const mockRepairGuides = [
    {
      id: 1,
      title: 'Honda Civic Engine Misfire Diagnosis',
      vehicle: '2018 Honda Civic',
      codes: ['P0300', 'P0301', 'P0302'],
      difficulty: 'Intermediate',
      timeEstimate: '2-3 hours',
      rating: 4.8,
      views: 1247,
      likes: 89,
      steps: 8,
      partsNeeded: ['Spark Plugs', 'Ignition Coils', 'OBD Scanner'],
      description: 'Complete guide for diagnosing and fixing engine misfires in Honda Civic vehicles'
    },
    {
      id: 2,
      title: 'Ford F-150 Brake Pad Replacement',
      vehicle: '2020 Ford F-150',
      codes: [],
      difficulty: 'Beginner',
      timeEstimate: '1-2 hours',
      rating: 4.6,
      views: 892,
      likes: 64,
      steps: 12,
      partsNeeded: ['Brake Pads', 'Brake Cleaner', 'C-Clamp'],
      description: 'Step-by-step guide for replacing front brake pads on Ford F-150 trucks'
    },
    {
      id: 3,
      title: 'Toyota Camry Oil Change Service',
      vehicle: '2019 Toyota Camry',
      codes: [],
      difficulty: 'Beginner',
      timeEstimate: '30 minutes',
      rating: 4.9,
      views: 2156,
      likes: 143,
      steps: 6,
      partsNeeded: ['Motor Oil', 'Oil Filter', 'Drain Pan'],
      description: 'Quick and easy oil change procedure for Toyota Camry hybrid and gas models'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-orange-600 bg-orange-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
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
            placeholder="Search repair guides by vehicle, code, or symptom..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-gray-900">1,247</div>
          <div className="text-sm text-gray-600">Repair Guides</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-600">89%</div>
          <div className="text-sm text-gray-600">Success Rate</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">4.7</div>
          <div className="text-sm text-gray-600">Avg Rating</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-orange-600">24</div>
          <div className="text-sm text-gray-600">New This Week</div>
        </div>
      </div>

      {/* Repair Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockRepairGuides.map(guide => (
          <div key={guide.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Book className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{guide.title}</h3>
                  <p className="text-sm text-gray-600">{guide.vehicle}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
                {guide.difficulty}
              </span>
            </div>

            <p className="text-sm text-gray-700 mb-4">{guide.description}</p>

            {/* Diagnostic Codes */}
            {guide.codes.length > 0 && (
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-900">Related Codes: </span>
                <div className="inline-flex space-x-1">
                  {guide.codes.map(code => (
                    <span key={code} className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Guide Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-sm">
                <span className="text-gray-600">Time: </span>
                <span className="font-medium text-gray-900">{guide.timeEstimate}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Steps: </span>
                <span className="font-medium text-gray-900">{guide.steps}</span>
              </div>
            </div>

            {/* Parts Needed */}
            <div className="mb-4">
              <span className="text-sm font-medium text-gray-900">Parts Needed:</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {guide.partsNeeded.map(part => (
                  <span key={part} className="inline-block bg-red-50 text-red-700 text-xs px-2 py-1 rounded">
                    {part}
                  </span>
                ))}
              </div>
            </div>

            {/* Engagement Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-900">{guide.rating}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Eye className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{guide.views}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ThumbsUp className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{guide.likes}</span>
                </div>
              </div>

              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                View Guide
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};