import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  MapPin,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Info,
  Layers,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Delhi locations with sample data
const delhiLocations = [
  {
    id: 1,
    name: 'Saket',
    area: 'South Delhi',
    lat: 28.5245,
    lng: 77.2026,
    avgPrice: 245.5,
    priceChange: +2.3,
    topCategory: 'Fruits & Vegetables',
    productCount: 423,
  },
  {
    id: 2,
    name: 'Vasant Kunj',
    area: 'South Delhi',
    lat: 28.5402,
    lng: 77.1542,
    avgPrice: 267.8,
    priceChange: +5.1,
    topCategory: 'Dairy & Breakfast',
    productCount: 389,
  },
  {
    id: 3,
    name: 'Greater Kailash',
    area: 'South Delhi',
    lat: 28.5485,
    lng: 77.2363,
    avgPrice: 289.2,
    priceChange: +8.4,
    topCategory: 'Organic Products',
    productCount: 412,
  },
  {
    id: 4,
    name: 'Hauz Khas',
    area: 'South Delhi',
    lat: 28.5494,
    lng: 77.2001,
    avgPrice: 256.3,
    priceChange: -1.2,
    topCategory: 'Beverages',
    productCount: 398,
  },
  {
    id: 5,
    name: 'Rajouri Garden',
    area: 'West Delhi',
    lat: 28.6392,
    lng: 77.1185,
    avgPrice: 198.5,
    priceChange: -3.5,
    topCategory: 'Staples',
    productCount: 445,
  },
  {
    id: 6,
    name: 'Punjabi Bagh',
    area: 'West Delhi',
    lat: 28.6730,
    lng: 77.1283,
    avgPrice: 205.2,
    priceChange: +1.8,
    topCategory: 'Snacks',
    productCount: 421,
  },
  {
    id: 7,
    name: 'Janakpuri',
    area: 'West Delhi',
    lat: 28.6219,
    lng: 77.0878,
    avgPrice: 192.8,
    priceChange: -2.1,
    topCategory: 'Fruits & Vegetables',
    productCount: 467,
  },
  {
    id: 8,
    name: 'Dwarka',
    area: 'West Delhi',
    lat: 28.5823,
    lng: 77.0500,
    avgPrice: 185.4,
    priceChange: -4.2,
    topCategory: 'Dairy & Breakfast',
    productCount: 489,
  },
  {
    id: 9,
    name: 'Connaught Place',
    area: 'Central Delhi',
    lat: 28.6315,
    lng: 77.2167,
    avgPrice: 312.5,
    priceChange: +12.3,
    topCategory: 'Premium Products',
    productCount: 356,
  },
  {
    id: 10,
    name: 'Karol Bagh',
    area: 'Central Delhi',
    lat: 28.6443,
    lng: 77.1909,
    avgPrice: 223.6,
    priceChange: +0.5,
    topCategory: 'Staples',
    productCount: 434,
  },
  {
    id: 11,
    name: 'Lajpat Nagar',
    area: 'South Delhi',
    lat: 28.5677,
    lng: 77.2433,
    avgPrice: 238.9,
    priceChange: +3.2,
    topCategory: 'Snacks',
    productCount: 401,
  },
  {
    id: 12,
    name: 'Defence Colony',
    area: 'South Delhi',
    lat: 28.5733,
    lng: 77.2333,
    avgPrice: 278.4,
    priceChange: +6.7,
    topCategory: 'Organic Products',
    productCount: 378,
  },
];

// Calculate area averages
const areaStats = [
  {
    area: 'South Delhi',
    avgPrice: 256.0,
    locations: 7,
    color: '#ef4444',
    priceRange: '₹238 - ₹289',
  },
  {
    area: 'West Delhi',
    avgPrice: 195.5,
    locations: 4,
    color: '#22c55e',
    priceRange: '₹185 - ₹205',
  },
  {
    area: 'Central Delhi',
    avgPrice: 268.0,
    locations: 2,
    color: '#3b82f6',
    priceRange: '₹224 - ₹313',
  },
];

export function DelhiMapSection() {
  const [selectedLocation, setSelectedLocation] = useState(delhiLocations[0]);

  return (
    <section id="map" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <MapPin className="w-4 h-4 mr-2" />
            Interactive Visualization
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Delhi Price Map
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore price variations across Delhi locations. South Delhi shows higher prices
            compared to West Delhi, with Central Delhi having the premium rates.
          </p>
        </div>

        <Tabs defaultValue="map" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="map">
              <MapPin className="w-4 h-4 mr-2" />
              Price Map
            </TabsTrigger>
            <TabsTrigger value="comparison">
              <Layers className="w-4 h-4 mr-2" />
              Area Comparison
            </TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Map Visualization */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Price Heatmap</span>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500" />
                          <span>Low</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-yellow-500" />
                          <span>Medium</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500" />
                          <span>High</span>
                        </div>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* Simplified Map Visualization */}
                    <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-xl h-[500px] overflow-hidden">
                      {/* Delhi Map Background */}
                      <svg
                        viewBox="0 0 800 600"
                        className="w-full h-full"
                        style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                      >
                        {/* Delhi Boundary (Simplified) */}
                        <path
                          d="M100,100 Q400,50 700,100 Q750,300 700,500 Q400,550 100,500 Q50,300 100,100"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="text-border"
                        />

                        {/* Area Zones */}
                        <ellipse
                          cx="450"
                          cy="350"
                          rx="200"
                          ry="150"
                          fill="rgba(239, 68, 68, 0.1)"
                          stroke="#ef4444"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                        />
                        <text x="450" y="350" textAnchor="middle" className="text-xs fill-red-500 font-medium">
                          South Delhi
                        </text>

                        <ellipse
                          cx="250"
                          cy="250"
                          rx="150"
                          ry="120"
                          fill="rgba(34, 197, 94, 0.1)"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                        />
                        <text x="250" y="250" textAnchor="middle" className="text-xs fill-green-500 font-medium">
                          West Delhi
                        </text>

                        <ellipse
                          cx="400"
                          cy="200"
                          rx="100"
                          ry="80"
                          fill="rgba(59, 130, 246, 0.1)"
                          stroke="#3b82f6"
                          strokeWidth="2"
                          strokeDasharray="5,5"
                        />
                        <text x="400" y="200" textAnchor="middle" className="text-xs fill-blue-500 font-medium">
                          Central Delhi
                        </text>

                        {/* Location Markers */}
                        {delhiLocations.map((loc) => {
                          const x = 200 + (loc.lng - 77.05) * 2000;
                          const y = 400 - (loc.lat - 28.5) * 1000;
                          const isSelected = selectedLocation.id === loc.id;
                          const priceColor =
                            loc.avgPrice < 200
                              ? '#22c55e'
                              : loc.avgPrice < 250
                              ? '#eab308'
                              : '#ef4444';

                          return (
                            <g
                              key={loc.id}
                              className="cursor-pointer"
                              onClick={() => setSelectedLocation(loc)}
                            >
                              <circle
                                cx={x}
                                cy={y}
                                r={isSelected ? 12 : 8}
                                fill={priceColor}
                                stroke="white"
                                strokeWidth={isSelected ? 3 : 2}
                                className="transition-all duration-300"
                              />
                              {isSelected && (
                                <>
                                  <circle
                                    cx={x}
                                    cy={y}
                                    r={20}
                                    fill="none"
                                    stroke={priceColor}
                                    strokeWidth="2"
                                    opacity="0.5"
                                  >
                                    <animate
                                      attributeName="r"
                                      from="12"
                                      to="25"
                                      dur="1s"
                                      repeatCount="indefinite"
                                    />
                                    <animate
                                      attributeName="opacity"
                                      from="0.5"
                                      to="0"
                                      dur="1s"
                                      repeatCount="indefinite"
                                    />
                                  </circle>
                                </>
                              )}
                              <text
                                x={x}
                                y={y - 15}
                                textAnchor="middle"
                                className={`text-xs font-medium ${
                                  isSelected ? 'fill-foreground' : 'fill-muted-foreground'
                                }`}
                              >
                                {loc.name}
                              </text>
                            </g>
                          );
                        })}
                      </svg>

                      {/* Legend Overlay */}
                      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm p-3 rounded-lg border text-xs">
                        <div className="font-medium mb-2">Price Legend</div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span>Below ₹200</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <span>₹200 - ₹250</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <span>Above ₹250</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Location Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-yellow-500" />
                      Location Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Selected Location Info */}
                      <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg">
                        <div className="text-2xl font-bold">{selectedLocation.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {selectedLocation.area}
                        </div>
                      </div>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted p-3 rounded-lg">
                          <div className="text-xs text-muted-foreground mb-1">Avg. Price</div>
                          <div className="text-xl font-bold flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            {selectedLocation.avgPrice}
                          </div>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <div className="text-xs text-muted-foreground mb-1">Price Change</div>
                          <div
                            className={`text-xl font-bold flex items-center gap-1 ${
                              selectedLocation.priceChange >= 0
                                ? 'text-red-500'
                                : 'text-green-500'
                            }`}
                          >
                            {selectedLocation.priceChange >= 0 ? (
                              <TrendingUp className="w-4 h-4" />
                            ) : (
                              <TrendingDown className="w-4 h-4" />
                            )}
                            {Math.abs(selectedLocation.priceChange)}%
                          </div>
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-muted-foreground">Products Tracked</span>
                          <span className="font-medium">{selectedLocation.productCount}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-muted-foreground">Top Category</span>
                          <span className="font-medium">{selectedLocation.topCategory}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-sm text-muted-foreground">Coordinates</span>
                          <span className="font-mono text-xs">
                            {selectedLocation.lat.toFixed(4)}, {selectedLocation.lng.toFixed(4)}
                          </span>
                        </div>
                      </div>

                      {/* Info Note */}
                      <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted p-3 rounded-lg">
                        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <p>
                          Click on any location marker on the map to view detailed pricing
                          information for that area.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Area-wise Price Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {areaStats.map((area) => (
                      <div
                        key={area.area}
                        className="border rounded-xl p-6 hover:shadow-lg transition-shadow"
                      >
                        <div
                          className="w-12 h-12 rounded-lg mb-4 flex items-center justify-center"
                          style={{ backgroundColor: `${area.color}20` }}
                        >
                          <MapPin className="w-6 h-6" style={{ color: area.color }} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">{area.area}</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Avg. Price</span>
                            <span className="font-medium">₹{area.avgPrice}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Locations</span>
                            <span className="font-medium">{area.locations}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">Price Range</span>
                            <span className="font-medium">{area.priceRange}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Price Difference Insight */}
                  <div className="mt-8 bg-yellow-50 dark:bg-yellow-950/30 p-6 rounded-xl">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-yellow-600" />
                      Key Insight: South vs West Delhi
                    </h4>
                    <p className="text-muted-foreground">
                      South Delhi locations show an average price premium of{' '}
                      <span className="font-semibold text-foreground">31%</span> compared to West
                      Delhi. The highest price variance is observed in premium categories like
                      Organic Products and Dairy, with South Delhi's Greater Kailash and Defence
                      Colony leading at ₹289 and ₹278 average prices respectively.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
