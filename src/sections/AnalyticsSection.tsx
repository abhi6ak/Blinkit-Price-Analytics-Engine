import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  BarChart3,
  TrendingUp,
  Package,
  Tag,
  ArrowUpRight,
  ArrowDownRight,
  BarChart,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Sample analytics data
const categoryData = [
  { category: 'Fruits & Vegetables', avgPrice: 125.5, change: +3.2, volume: 2340 },
  { category: 'Dairy & Breakfast', avgPrice: 245.8, change: +1.8, volume: 1890 },
  { category: 'Snacks', avgPrice: 89.5, change: -2.1, volume: 3120 },
  { category: 'Beverages', avgPrice: 156.3, change: +4.5, volume: 1567 },
  { category: 'Staples', avgPrice: 198.2, change: -0.8, volume: 2789 },
];

const topDiscounts = [
  { product: 'Amul Butter 500g', location: 'Dwarka', mrp: 275, price: 235, discount: 14.5 },
  { product: 'Tata Salt 1kg', location: 'Janakpuri', mrp: 28, price: 22, discount: 21.4 },
  { product: 'Maggi Noodles (8 pack)', location: 'Rajouri Garden', mrp: 96, price: 78, discount: 18.8 },
  { product: 'Fresh Apples 1kg', location: 'Saket', mrp: 180, price: 149, discount: 17.2 },
  { product: 'Nestle Milk 1L', location: 'Punjabi Bagh', mrp: 72, price: 62, discount: 13.9 },
];

const priceVarianceData = [
  { product: 'Amul Butter 500g', southDelhi: 285, westDelhi: 245, variance: 16.3 },
  { product: 'Tata Salt 1kg', southDelhi: 30, westDelhi: 24, variance: 25.0 },
  { product: 'Fresh Milk 1L', southDelhi: 68, westDelhi: 62, variance: 9.7 },
  { product: 'Basmati Rice 5kg', southDelhi: 450, westDelhi: 395, variance: 13.9 },
  { product: 'Bread (Brown)', southDelhi: 55, westDelhi: 48, variance: 14.6 },
];

const hourlyTrend = [
  { hour: '6 AM', price: 198 },
  { hour: '8 AM', price: 201 },
  { hour: '10 AM', price: 205 },
  { hour: '12 PM', price: 208 },
  { hour: '2 PM', price: 206 },
  { hour: '4 PM', price: 210 },
  { hour: '6 PM', price: 214 },
  { hour: '8 PM', price: 212 },
  { hour: '10 PM', price: 209 },
];

export function AnalyticsSection() {
  return (
    <section id="analytics" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <BarChart3 className="w-4 h-4 mr-2" />
            Data Analytics
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Price Analytics & Insights
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Deep dive into pricing trends, category analysis, and discount opportunities
            across Delhi locations.
          </p>
        </div>

        <Tabs defaultValue="categories" className="w-full">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="categories">
              <Package className="w-4 h-4 mr-2" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="discounts">
              <Tag className="w-4 h-4 mr-2" />
              Top Discounts
            </TabsTrigger>
            <TabsTrigger value="variance">
              <BarChart className="w-4 h-4 mr-2" />
              Price Variance
            </TabsTrigger>
          </TabsList>

          {/* Categories Tab */}
          <TabsContent value="categories" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-yellow-500" />
                      Category-wise Average Prices
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {categoryData.map((item, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{item.category}</span>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-muted-foreground">
                                {item.volume.toLocaleString()} products
                              </span>
                              <span className="font-semibold">₹{item.avgPrice}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <Progress
                                value={(item.avgPrice / 300) * 100}
                                className="h-2"
                              />
                            </div>
                            <div
                              className={`flex items-center text-sm ${
                                item.change >= 0 ? 'text-red-500' : 'text-green-500'
                              }`}
                            >
                              {item.change >= 0 ? (
                                <ArrowUpRight className="w-4 h-4" />
                              ) : (
                                <ArrowDownRight className="w-4 h-4" />
                              )}
                              {Math.abs(item.change)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-yellow-500" />
                      Hourly Price Trend
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {/* Simple Bar Chart */}
                    <div className="h-[300px] flex items-end justify-between gap-2">
                      {hourlyTrend.map((item, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center gap-2">
                          <div
                            className="w-full bg-yellow-500 rounded-t-lg transition-all duration-500 hover:bg-yellow-400"
                            style={{
                              height: `${((item.price - 190) / 30) * 200}px`,
                              minHeight: '20px',
                            }}
                          />
                          <span className="text-xs text-muted-foreground">{item.hour}</span>
                          <span className="text-xs font-medium">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 text-center">
                      Average basket price fluctuates throughout the day,
                      peaking at 6 PM during rush hours.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Discounts Tab */}
          <TabsContent value="discounts" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Tag className="w-5 h-5 text-green-500" />
                    Top Discounted Products by Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium">Product</th>
                          <th className="text-left py-3 px-4 font-medium">Location</th>
                          <th className="text-right py-3 px-4 font-medium">MRP</th>
                          <th className="text-right py-3 px-4 font-medium">Price</th>
                          <th className="text-right py-3 px-4 font-medium">Discount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topDiscounts.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-muted/50">
                            <td className="py-4 px-4">
                              <div className="font-medium">{item.product}</div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant="secondary">{item.location}</Badge>
                            </td>
                            <td className="py-4 px-4 text-right text-muted-foreground line-through">
                              ₹{item.mrp}
                            </td>
                            <td className="py-4 px-4 text-right font-semibold">
                              ₹{item.price}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Badge className="bg-green-500 text-white">
                                {item.discount}% OFF
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Variance Tab */}
          <TabsContent value="variance" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart className="w-5 h-5 text-blue-500" />
                    South Delhi vs West Delhi Price Variance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4 font-medium">Product</th>
                          <th className="text-right py-3 px-4 font-medium text-red-500">
                            South Delhi
                          </th>
                          <th className="text-right py-3 px-4 font-medium text-green-500">
                            West Delhi
                          </th>
                          <th className="text-right py-3 px-4 font-medium">Variance</th>
                        </tr>
                      </thead>
                      <tbody>
                        {priceVarianceData.map((item, index) => (
                          <tr key={index} className="border-b hover:bg-muted/50">
                            <td className="py-4 px-4">
                              <div className="font-medium">{item.product}</div>
                            </td>
                            <td className="py-4 px-4 text-right font-semibold text-red-500">
                              ₹{item.southDelhi}
                            </td>
                            <td className="py-4 px-4 text-right font-semibold text-green-500">
                              ₹{item.westDelhi}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <Badge
                                variant="outline"
                                className="border-yellow-500 text-yellow-600"
                              >
                                {item.variance}%
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-red-500">₹267.8</div>
                      <div className="text-sm text-muted-foreground">South Delhi Avg</div>
                    </div>
                    <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-500">₹195.5</div>
                      <div className="text-sm text-muted-foreground">West Delhi Avg</div>
                    </div>
                    <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-yellow-600">37%</div>
                      <div className="text-sm text-muted-foreground">Average Premium</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: 'Products Tracked', value: '5,240', change: '+12%' },
            { label: 'Avg. Discount', value: '14.2%', change: '+2.1%' },
            { label: 'Price Updates/Day', value: '1,440', change: 'Stable' },
            { label: 'Data Accuracy', value: '98.5%', change: '+0.3%' },
          ].map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="text-sm text-muted-foreground">{stat.label}</div>
                <div className="flex items-end gap-2 mt-1">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div
                    className={`text-xs ${
                      stat.change.includes('+')
                        ? 'text-green-500'
                        : stat.change.includes('-')
                        ? 'text-red-500'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {stat.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
