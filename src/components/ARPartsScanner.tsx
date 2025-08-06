import React, { useState, useRef, useEffect } from 'react';
import { Camera, Scan, X, Info, ShoppingCart, Zap, Target } from 'lucide-react';

export const ARPartsScanner: React.FC = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [identifiedPart, setIdentifiedPart] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Mock part identification data
  const mockPartData = {
    name: 'Duralast Gold Brake Pad Set',
    partNumber: 'DG1363',
    price: 49.99,
    compatibility: '2018 Honda Civic',
    inStock: true,
    confidence: 94,
    description: 'Premium ceramic brake pads with superior stopping power',
    specifications: [
      'Ceramic compound for quiet operation',
      'Low dust formula',
      'Temperature resistant up to 650°F',
      'Includes hardware kit'
    ],
    alternatives: [
      { name: 'Duralast Brake Pads', price: 34.99, partNumber: 'D1363' },
      { name: 'Wagner Brake Pads', price: 42.99, partNumber: 'ZX1363' }
    ]
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      setHasPermission(true);
      return stream;
    } catch (error) {
      setHasPermission(false);
      console.error('Camera permission denied:', error);
      return null;
    }
  };

  const startCamera = async () => {
    const stream = await requestCameraPermission();
    if (stream && videoRef.current) {
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setIsScanning(true);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
    setIdentifiedPart(null);
  };

  const captureAndAnalyze = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);

      setIsAnalyzing(true);
      
      // Simulate AI analysis
      setTimeout(() => {
        setIdentifiedPart(mockPartData);
        setIsAnalyzing(false);
      }, 2000);
    }
  };

  const addToCart = () => {
    // Add to cart functionality
    console.log('Adding to cart:', identifiedPart);
  };

  if (hasPermission === false) {
    return (
      <div className="text-center py-12">
        <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Camera Access Required</h3>
        <p className="text-gray-600 mb-6">
          To use AR parts identification, please allow camera access in your browser settings.
        </p>
        <button
          onClick={requestCameraPermission}
          className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
        >
          Enable Camera
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AR Scanner Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <Zap className="h-6 w-6" />
          <h2 className="text-2xl font-bold">AR Parts Scanner</h2>
        </div>
        <p className="text-purple-100">
          Point your camera at any auto part to instantly identify it and check compatibility.
        </p>
      </div>

      {/* Camera Interface */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        {!isScanning ? (
          <div className="p-8 text-center">
            <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
              <Camera className="h-12 w-12 text-gray-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Start AR Scanning</h3>
            <p className="text-gray-600 mb-6">
              Use your device's camera to identify auto parts in real-time and get instant compatibility information.
            </p>
            <button
              onClick={startCamera}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Camera className="h-5 w-5" />
              <span>Start Camera</span>
            </button>
          </div>
        ) : (
          <div className="relative">
            {/* Video Stream */}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-96 object-cover bg-black"
            />
            
            {/* AR Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Scanning Frame */}
              <div className="absolute inset-4 border-2 border-purple-500 rounded-lg">
                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-purple-500"></div>
                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-purple-500"></div>
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-purple-500"></div>
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-purple-500"></div>
                
                {/* Center Target */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Target className="h-8 w-8 text-purple-500" />
                </div>
              </div>

              {/* Instructions */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-75 text-white px-4 py-2 rounded-lg">
                <p className="text-sm">Point camera at auto part to identify</p>
              </div>

              {/* Analysis Indicator */}
              {isAnalyzing && (
                <div className="absolute inset-0 bg-purple-600 bg-opacity-20 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-6 text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-3"></div>
                    <p className="text-purple-600 font-medium">Analyzing part...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4 pointer-events-auto">
              <button
                onClick={captureAndAnalyze}
                disabled={isAnalyzing}
                className="bg-purple-600 text-white p-4 rounded-full hover:bg-purple-700 disabled:opacity-50 transition-colors"
              >
                <Scan className="h-6 w-6" />
              </button>
              <button
                onClick={stopCamera}
                className="bg-red-600 text-white p-4 rounded-full hover:bg-red-700 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hidden canvas for image capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Identified Part Results */}
      {identifiedPart && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-100 p-2 rounded-full">
                <Info className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Part Identified!</h3>
                <p className="text-green-600">Confidence: {identifiedPart.confidence}%</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">${identifiedPart.price}</div>
              <div className="text-sm text-green-600">In Stock</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Part Information */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">{identifiedPart.name}</h4>
              <p className="text-sm text-gray-600 mb-3">Part #: {identifiedPart.partNumber}</p>
              <p className="text-sm text-gray-700 mb-4">{identifiedPart.description}</p>
              
              <div className="bg-blue-50 rounded-lg p-3 mb-4">
                <p className="text-sm font-medium text-blue-900">Compatible with:</p>
                <p className="text-sm text-blue-700">{identifiedPart.compatibility}</p>
              </div>

              <div>
                <h5 className="font-medium text-gray-900 mb-2">Specifications:</h5>
                <ul className="space-y-1">
                  {identifiedPart.specifications.map((spec: string, index: number) => (
                    <li key={index} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions and Alternatives */}
            <div>
              <div className="space-y-3 mb-6">
                <button
                  onClick={addToCart}
                  className="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>Add to Cart</span>
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  View Installation Guide
                </button>
              </div>

              {/* Alternative Parts */}
              <div>
                <h5 className="font-medium text-gray-900 mb-3">Alternative Options:</h5>
                <div className="space-y-2">
                  {identifiedPart.alternatives.map((alt: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{alt.name}</p>
                        <p className="text-xs text-gray-600">#{alt.partNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">${alt.price}</p>
                        <button className="text-xs text-red-600 hover:text-red-700">
                          Select
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-3">AR Scanning Tips</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p>Ensure good lighting for best results</p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p>Hold camera steady and focus on part labels</p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p>Clean parts work better than dirty ones</p>
          </div>
          <div className="flex items-start space-x-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
            <p>Try different angles if not recognized</p>
          </div>
        </div>
      </div>
    </div>
  );
};