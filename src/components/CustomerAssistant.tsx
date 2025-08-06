import React, { useState } from 'react';
import { MessageSquare, User, Bot, Send, Phone, Star } from 'lucide-react';

export const CustomerAssistant: React.FC = () => {
  const [activeChat, setActiveChat] = useState<any>(null);
  const [message, setMessage] = useState('');

  const mockCustomers = [
    {
      id: 1,
      name: 'John Smith',
      phone: '(555) 123-4567',
      vehicle: '2018 Honda Civic',
      issue: 'Engine misfiring',
      status: 'active',
      lastMessage: 'Can you help me find the right spark plugs?',
      aiSuggestion: 'Recommend NGK Iridium IX spark plugs for Honda Civic 1.5L engine',
      priority: 'high'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      phone: '(555) 234-5678',
      vehicle: '2020 Ford F-150',
      issue: 'Brake squealing',
      status: 'waiting',
      lastMessage: 'My brakes are making noise when I stop',
      aiSuggestion: 'Check brake pad wear, likely needs Duralast brake pads',
      priority: 'medium'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-orange-100 text-orange-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Customer Queue */}
      <div className="lg:col-span-1 bg-white border border-gray-200 rounded-lg">
        <div className="p-4 border-b border-gray-200">
          <h3 className="font-semibold text-gray-900">Customer Queue</h3>
          <p className="text-sm text-gray-600">Active support requests</p>
        </div>
        
        <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
          {mockCustomers.map(customer => (
            <div 
              key={customer.id}
              onClick={() => setActiveChat(customer)}
              className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                activeChat?.id === customer.id ? 'bg-blue-50 border-r-2 border-blue-600' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{customer.name}</h4>
                  <p className="text-sm text-gray-600">{customer.vehicle}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(customer.priority)}`}>
                  {customer.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{customer.issue}</p>
              <p className="text-xs text-gray-500 italic">"{customer.lastMessage}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Interface */}
      <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg flex flex-col">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{activeChat.name}</h3>
                    <p className="text-sm text-gray-600">{activeChat.phone} • {activeChat.vehicle}</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  <Phone className="h-4 w-4" />
                  <span>Call</span>
                </button>
              </div>
            </div>

            {/* AI Suggestion */}
            <div className="p-4 bg-green-50 border-b border-gray-200">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-1.5 rounded-full">
                  <Bot className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-green-900 text-sm">AI Recommendation</h4>
                  <p className="text-green-700 text-sm mt-1">{activeChat.aiSuggestion}</p>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
              <div className="flex items-start space-x-3">
                <div className="bg-gray-100 p-2 rounded-full">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
                <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                  <p className="text-sm text-gray-900">{activeChat.lastMessage}</p>
                  <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 flex-row-reverse">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Bot className="h-4 w-4 text-blue-600" />
                </div>
                <div className="bg-blue-600 text-white rounded-lg p-3 max-w-xs">
                  <p className="text-sm">I can help you find the right spark plugs for your 2018 Honda Civic. Based on your symptoms, I recommend NGK Iridium IX spark plugs. Would you like me to check our current inventory?</p>
                  <p className="text-xs text-blue-100 mt-1">Just now</p>
                </div>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p>Select a customer to start assisting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};