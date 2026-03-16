import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Search,
  Download,
  Filter,
  Table2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Sample product data
const sampleProducts = [
  {
    id: 'FV_001',
    name: 'Fresh Apples (Shimla) 1kg',
    category: 'Fruits & Vegetables',
    location: 'Saket',
    area: 'South Delhi',
    price: 149,
    mrp: 180,
    discount: 17.2,
    quantity: '1 kg',
    inStock: true,
    lastUpdated: '2024-03-08 14:30',
  },
  {
    id: 'DB_001',
    name: 'Amul Butter 500g',
    category: 'Dairy & Breakfast',
    location: 'Dwarka',
    area: 'West Delhi',
    price: 235,
    mrp: 275,
    discount: 14.5,
    quantity: '500 g',
    inStock: true,
    lastUpdated: '2024-03-08 13:45',
  },
  {
    id: 'ST_001',
    name: 'Tata Salt 1kg',
    category: 'Staples',
    location: 'Janakpuri',
    area: 'West Delhi',
    price: 22,
    mrp: 28,
    discount: 21.4,
    quantity: '1 kg',
    inStock: true,
    lastUpdated: '2024-03-08 12:20',
  },
  {
    id: 'SN_001',
    name: 'Maggi Noodles (8 pack)',
    category: 'Snacks',
    location: 'Rajouri Garden',
    area: 'West Delhi',
    price: 78,
    mrp: 96,
    discount: 18.8,
    quantity: '560 g',
    inStock: true,
    lastUpdated: '2024-03-08 11:15',
  },
  {
    id: 'BV_001',
    name: 'Coca Cola 2L',
    category: 'Beverages',
    location: 'Vasant Kunj',
    area: 'South Delhi',
    price: 85,
    mrp: 95,
    discount: 10.5,
    quantity: '2 L',
    inStock: false,
    lastUpdated: '2024-03-08 10:00',
  },
  {
    id: 'FV_002',
    name: 'Fresh Bananas 1 dozen',
    category: 'Fruits & Vegetables',
    location: 'Greater Kailash',
    area: 'South Delhi',
    price: 65,
    mrp: 75,
    discount: 13.3,
    quantity: '12 pcs',
    inStock: true,
    lastUpdated: '2024-03-08 09:30',
  },
  {
    id: 'DB_002',
    name: 'Nestle Milk 1L',
    category: 'Dairy & Breakfast',
    location: 'Punjabi Bagh',
    area: 'West Delhi',
    price: 62,
    mrp: 72,
    discount: 13.9,
    quantity: '1 L',
    inStock: true,
    lastUpdated: '2024-03-08 08:45',
  },
  {
    id: 'ST_002',
    name: 'India Gate Basmati Rice 5kg',
    category: 'Staples',
    location: 'Connaught Place',
    area: 'Central Delhi',
    price: 450,
    mrp: 520,
    discount: 13.5,
    quantity: '5 kg',
    inStock: true,
    lastUpdated: '2024-03-08 07:30',
  },
  {
    id: 'SN_002',
    name: 'Lay\'s Chips (Assorted)',
    category: 'Snacks',
    location: 'Hauz Khas',
    area: 'South Delhi',
    price: 35,
    mrp: 40,
    discount: 12.5,
    quantity: '52 g',
    inStock: true,
    lastUpdated: '2024-03-08 06:15',
  },
  {
    id: 'BV_002',
    name: 'Tropicana Orange Juice 1L',
    category: 'Beverages',
    location: 'Karol Bagh',
    area: 'Central Delhi',
    price: 95,
    mrp: 110,
    discount: 13.6,
    quantity: '1 L',
    inStock: true,
    lastUpdated: '2024-03-08 05:00',
  },
];

const categories = ['All Categories', 'Fruits & Vegetables', 'Dairy & Breakfast', 'Snacks', 'Beverages', 'Staples'];
const areas = ['All Areas', 'South Delhi', 'West Delhi', 'Central Delhi'];

export function DataTableSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter products
  const filteredProducts = sampleProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Categories' || product.category === selectedCategory;
    const matchesArea = selectedArea === 'All Areas' || product.area === selectedArea;
    return matchesSearch && matchesCategory && matchesArea;
  });

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="data" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Table2 className="w-4 h-4 mr-2" />
            Raw Data
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Scraped Product Data
          </h2>
          {/* compute and show the most recent scrape date/time */}
          {(() => {
            // find the latest timestamp in the sample data
            const latest = sampleProducts.reduce((prev, curr) => {
              return curr.lastUpdated > prev ? curr.lastUpdated : prev;
            }, sampleProducts[0]?.lastUpdated || '');
            return (
              <p className="text-sm text-muted-foreground mb-2">
                Last scraped: {latest || 'unknown'}
              </p>
            );
          })()}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse and filter through the scraped product data from various Delhi locations.
            All prices are updated in real-time.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card>
            <CardHeader>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <CardTitle>Product Database</CardTitle>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export CSV
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export JSON
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={selectedArea} onValueChange={setSelectedArea}>
                    <SelectTrigger className="w-[180px]">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Area" />
                    </SelectTrigger>
                    <SelectContent>
                      {areas.map((area) => (
                        <SelectItem key={area} value={area}>
                          {area}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-right">MRP</TableHead>
                      <TableHead className="text-right">Discount</TableHead>
                      <TableHead className="text-right">Last Updated</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-xs text-muted-foreground">{product.id}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{product.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div>{product.location}</div>
                            <div className="text-xs text-muted-foreground">{product.area}</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          ₹{product.price}
                        </TableCell>
                        <TableCell className="text-right text-muted-foreground line-through">
                          ₹{product.mrp}
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge className="bg-green-500 text-white">
                            {product.discount}%
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-xs text-muted-foreground">
                          {product.lastUpdated}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={product.inStock ? 'default' : 'secondary'}
                            className={
                              product.inStock
                                ? 'bg-green-500/10 text-green-600 hover:bg-green-500/20'
                                : 'bg-red-500/10 text-red-600 hover:bg-red-500/20'
                            }
                          >
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-muted-foreground">
                  Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                  {Math.min(currentPage * itemsPerPage, filteredProducts.length)} of{' '}
                  {filteredProducts.length} products
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="text-sm">
                    Page {currentPage} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Database Schema Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardHeader>
              <CardTitle className="text-white">PostgreSQL + PostGIS Schema</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div>
                  <div className="font-semibold text-yellow-400 mb-2">locations</div>
                  <pre className="text-xs text-slate-300 overflow-x-auto">
                    {`id SERIAL PRIMARY KEY
name VARCHAR(100)
lat DECIMAL(10, 8)
lng DECIMAL(11, 8)
area VARCHAR(100)
geom GEOMETRY(POINT, 4326)`}
                  </pre>
                </div>
                <div>
                  <div className="font-semibold text-yellow-400 mb-2">products</div>
                  <pre className="text-xs text-slate-300 overflow-x-auto">
                    {`id VARCHAR(100) PRIMARY KEY
name VARCHAR(500)
category VARCHAR(100)
quantity VARCHAR(100)
image_url TEXT`}
                  </pre>
                </div>
                <div>
                  <div className="font-semibold text-yellow-400 mb-2">price_data</div>
                  <pre className="text-xs text-slate-300 overflow-x-auto">
                    {`id SERIAL PRIMARY KEY
product_id VARCHAR(100)
location_id INTEGER
price DECIMAL(10, 2)
mrp DECIMAL(10, 2)
discount_percent DECIMAL(5, 2)
scraped_at TIMESTAMP`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
