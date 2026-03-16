// Real-time Blinkit Data Dashboard
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Clock, MapPin, TrendingUp, Package, RefreshCw, AlertCircle } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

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

interface ScrapingStatus {
  status: 'active' | 'idle';
  last_scrape: string;
  locations_scraped: number;
  total_products_scraped: number;
  next_scrape_estimate: string;
}

export default function BlinkitDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [scrapingStatus, setScrapingStatus] = useState<ScrapingStatus | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchProduct, setSearchProduct] = useState<string>('');
  const [priceComparison, setPriceComparison] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [lastUpdate, setLastUpdate] = useState<string>('');

  // Fetch data from API
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      // Fetch all data in parallel
      const [productsRes, locationsRes, statusRes] = await Promise.all([
        fetch(`${API_BASE_URL}/api/products/latest?limit=100`),
        fetch(`${API_BASE_URL}/api/locations`),
        fetch(`${API_BASE_URL}/api/scraping/status`)
      ]);

      if (!productsRes.ok || !locationsRes.ok || !statusRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const [productsData, locationsData, statusData] = await Promise.all([
        productsRes.json(),
        locationsRes.json(),
        statusRes.json()
      ]);

      setProducts(productsData.products || []);
      setLocations(locationsData.locations || []);
      setScrapingStatus(statusData);
      setLastUpdate(new Date().toLocaleTimeString());

    } catch (err) {
      setError('Failed to connect to the API server. Make sure the API server is running on port 8000.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch price comparison
  const fetchPriceComparison = async (productName: string) => {
    if (!productName.trim()) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/prices/comparison?product_name=${encodeURIComponent(productName)}`);
      if (response.ok) {
        const data = await response.json();
        setPriceComparison(data);
      }
    } catch (err) {
      console.error('Price comparison error:', err);
    }
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  // Filter products based on selections
  const filteredProducts = products.filter(product => {
    if (selectedLocation && product.location_name !== selectedLocation) return false;
    if (selectedCategory && product.category !== selectedCategory) return false;
    if (searchProduct && !product.name.toLowerCase().includes(searchProduct.toLowerCase())) return false;
    return true;
  });

  // Get unique categories
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Blinkit Real-time Dashboard</h1>
            <p className="text-gray-600 mt-1">Live price monitoring across Delhi locations</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              Last updated: {lastUpdate || 'Never'}
            </div>
            <Button onClick={fetchData} disabled={loading} className="flex items-center space-x-2">
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Scraping Status */}
        {scrapingStatus && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Scraping Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-gray-500">Status</div>
                  <Badge variant={scrapingStatus.status === 'active' ? 'default' : 'secondary'}>
                    {scrapingStatus.status}
                  </Badge>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Last Scrape</div>
                  <div className="font-medium">
                    {scrapingStatus.last_scrape ? 
                      new Date(scrapingStatus.last_scrape).toLocaleString() : 
                      'Never'
                    }
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Products Today</div>
                  <div className="font-medium">{scrapingStatus.total_products_scraped}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-500">Next Update</div>
                  <div className="font-medium">{scrapingStatus.next_scrape_estimate}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Locations</SelectItem>
                  {locations.map(location => (
                    <SelectItem key={location.id} value={location.name}>
                      {location.name} ({location.area})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                placeholder="Search products..."
                value={searchProduct}
                onChange={(e) => setSearchProduct(e.target.value)}
              />

              <Button 
                onClick={() => fetchPriceComparison(searchProduct)}
                disabled={!searchProduct.trim()}
              >
                Compare Prices
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="products" className="space-y-4">
          <TabsList>
            <TabsTrigger value="products">Products ({filteredProducts.length})</TabsTrigger>
            <TabsTrigger value="comparison">Price Comparison</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5" />
                  <span>Latest Products</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">Loading products...</div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {filteredProducts.map(product => (
                      <div key={`${product.id}-${product.location_name}`} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-medium">{product.name}</h3>
                            <div className="flex items-center space-x-2 mt-1">
                              <Badge variant="outline">{product.category}</Badge>
                              <div className="flex items-center text-sm text-gray-500">
                                <MapPin className="h-3 w-3 mr-1" />
                                {product.location_name}, {product.location_area}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold">₹{product.price}</div>
                            {product.mrp > product.price && (
                              <div className="text-sm text-gray-500 line-through">₹{product.mrp}</div>
                            )}
                            {product.discount_percent > 0 && (
                              <Badge variant="secondary" className="mt-1">
                                {product.discount_percent}% OFF
                              </Badge>
                            )}
                            <div className="mt-1">
                              <Badge variant={product.in_stock ? 'default' : 'destructive'}>
                                {product.in_stock ? 'In Stock' : 'Out of Stock'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Price Comparison</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {priceComparison ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <div className="text-sm text-gray-500">Min Price</div>
                        <div className="text-lg font-bold text-green-600">₹{priceComparison.statistics.min_price}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Max Price</div>
                        <div className="text-lg font-bold text-red-600">₹{priceComparison.statistics.max_price}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Average</div>
                        <div className="text-lg font-bold">₹{priceComparison.statistics.avg_price}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Price Range</div>
                        <div className="text-lg font-bold">₹{priceComparison.statistics.price_range}</div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      {priceComparison.comparisons.map((item: any, index: number) => (
                        <div key={index} className="flex justify-between items-center p-3 border rounded">
                          <div>
                            <div className="font-medium">{item.location_name}</div>
                            <div className="text-sm text-gray-500">{item.location_area}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">₹{item.price}</div>
                            <Badge variant={item.in_stock ? 'default' : 'destructive'}>
                              {item.in_stock ? 'Available' : 'Out of Stock'}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Search for a product to see price comparison across locations
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  Analytics dashboard coming soon...
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
