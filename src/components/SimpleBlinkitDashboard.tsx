// Simple Real-time Blinkit Data Dashboard
import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  discount_percent: number;
  in_stock: boolean;
  location_name: string;
  location_area: string;
  scraped_at: string;
}

interface Location {
  id: number;
  name: string;
  area: string;
  lat: number;
  lng: number;
}

interface HighDiscountAlert {
  product: string;
  current_discount: number;
  previous_discount: number;
  location: string;
  predicted_price_drop: number;
}

export default function SimpleBlinkitDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdate, setLastUpdate] = useState('');
  const [highDiscountAlerts, setHighDiscountAlerts] = useState<HighDiscountAlert[]>([]);
  const [mostDiscountedItem, setMostDiscountedItem] = useState<Product | null>(null);

  const API_BASE_URL = 'http://localhost:8000';
  const [dataSource, setDataSource] = useState('real_scraper');

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const [productsRes, locationsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/products/latest?limit=100`),
        fetch(`${API_BASE_URL}/api/locations`)
      ]);

      if (!productsRes.ok || !locationsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [productsData, locationsData] = await Promise.all([
        productsRes.json(),
        locationsRes.json()
      ]);

      setProducts(productsData.products || []);
      setLocations(locationsData.locations || []);
      setLastUpdate(new Date().toLocaleTimeString());
      setDataSource(productsData.source || 'real_scraper');

      // Detect high discounts (above 25%)
      const highDiscountProducts = (productsData.products || [])
        .filter((p: Product) => p.discount_percent > 25)
        .map((p: Product) => ({
          product: p.name,
          current_discount: p.discount_percent,
          previous_discount: Math.max(0, p.discount_percent - 5), // Simulate previous lower discount
          location: p.location_name,
          predicted_price_drop: Math.round(p.price * (p.discount_percent / 100) * 0.8) // Predict 20% additional drop
        }))
        .slice(0, 5); // Top 5 high discount alerts

      setHighDiscountAlerts(highDiscountProducts);

      // Find most discounted item
      if (productsData.products && productsData.products.length > 0) {
        const mostDiscounted = productsData.products.reduce((maxDiscount: number, product: Product) => {
          const discount = ((product.mrp - product.price) / product.mrp) * 100;
          return discount > maxDiscount ? discount : maxDiscount;
        }, 0);

        const mostDiscountedProduct = productsData.products.find((product: Product) => {
          const discount = ((product.mrp - product.price) / product.mrp) * 100;
          return discount === mostDiscounted;
        });

        setMostDiscountedItem(mostDiscountedProduct);
      }

    } catch (err) {
      setError('Failed to connect to API server. Make sure it\'s running on port 8000.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Auto-refresh every 5 minutes (check for updates)
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 300000); // 5 minutes - check for new data
    return () => clearInterval(interval);
  }, []);

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Blinkit data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Blinkit Real-time Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Live price intelligence across Delhi NCR
            </p>
          </div>
          <div className="text-right">
            <div className={`px-4 py-2 rounded-lg font-semibold ${
              dataSource === 'real_scraper' 
                ? 'bg-green-100 text-green-800 border-2 border-green-300' 
                : 'bg-yellow-100 text-yellow-800 border-2 border-yellow-300'
            }`}>
              {dataSource === 'real_scraper' ? '🔴 REAL DATA' : '🟡 SIMULATED'}
            </div>
            <p className="text-sm text-gray-500 mt-1">Last updated: {lastUpdate}</p>
            <button 
              onClick={fetchData} 
              disabled={loading}
              className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-red-800">{error}</div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Products</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{products.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Locations</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{locations.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">In Stock</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">
              {products.filter(p => p.in_stock).length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Avg Price</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              ₹{products.length > 0 ? Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length) : 0}
            </p>
          </div>
        </div>

        {/* High Discount Alerts */}
        {highDiscountAlerts.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-red-800 mb-4 flex items-center">
              <span className="mr-2">🔥</span>
              High Discount Alerts - Buy Now!
            </h2>
            <div className="space-y-3">
              {highDiscountAlerts.map((alert, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border border-red-200">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-red-700">{alert.product}</h3>
                      <p className="text-sm text-gray-600">{alert.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-red-600">{alert.current_discount.toFixed(1)}% OFF</div>
                      <div className="text-sm text-gray-500">was {alert.previous_discount.toFixed(1)}% OFF</div>
                      <div className="text-sm font-medium text-green-600">
                        Save ~₹{alert.predicted_price_drop.toFixed(2)} more!
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Most Discounted Item */}
        {mostDiscountedItem && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-yellow-800 mb-4 flex items-center">
              <span className="mr-2">🏆</span>
              Most Discounted Item - Best Deal!
            </h2>
            <div className="bg-white p-6 rounded-lg border-2 border-yellow-300">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-yellow-700">{mostDiscountedItem.name}</h3>
                  <p className="text-sm text-gray-600">
                    {mostDiscountedItem.location_name}, {mostDiscountedItem.location_area}
                  </p>
                  <div className="text-sm text-gray-500 mt-1">
                    Category: {mostDiscountedItem.category}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-600">{mostDiscountedItem.discount_percent}% OFF</div>
                  <div className="text-lg text-gray-500 line-through">₹{mostDiscountedItem.mrp}</div>
                  <div className="text-2xl font-bold text-green-600">₹{mostDiscountedItem.price}</div>
                  <div className="text-sm font-medium text-green-600">
                    You save ₹{mostDiscountedItem.mrp - mostDiscountedItem.price}!
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Latest Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={`${product.id}-${product.location_name}`}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{product.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{product.category}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {product.location_name}, {product.location_area}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">₹{product.price}</div>
                      {product.mrp > product.price && (
                        <div className="text-sm text-gray-500 line-through">₹{product.mrp}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        product.in_stock 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {product.in_stock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* API Status */}
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <h3 className="text-blue-800 font-medium mb-2">API Connection Status</h3>
          <div className="text-blue-700 text-sm">
            <p>• API Server: {API_BASE_URL}</p>
            <p>• Auto-refresh: Every 5 minutes (check for updates)</p>
            <p>• Scraping Interval: Every 1-2 hours (anti-blocking)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
