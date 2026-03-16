import { useState } from 'react';

function TestApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Test React App</h1>
        <div className="bg-white p-6 rounded-lg shadow">
          <p className="text-gray-600 mb-4">This is a test to verify React is working.</p>
          <button 
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Count: {count}
          </button>
        </div>
        
        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">API Test</h2>
          <button 
            onClick={async () => {
              try {
                const response = await fetch('http://localhost:8000/api/health');
                const data = await response.json();
                alert('API is working: ' + JSON.stringify(data));
              } catch (error) {
                alert('API Error: ' + (error as Error).message);
              }
            }}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Test API Connection
          </button>
        </div>
      </div>
    </div>
  );
}

export default TestApp;
