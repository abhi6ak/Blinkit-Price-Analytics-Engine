import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Database,
  GitBranch,
  MapPin,
  Settings,
  BarChart3,
  ArrowRight,
  Clock,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'framer-motion';

const pipelineStages = [
  {
    id: 'ingestion',
    stage: 'Ingestion',
    tool: 'Playwright + Python',
    description: 'Best for navigating the map and setting the location in Delhi.',
    icon: MapPin,
    color: 'bg-blue-500',
    features: ['Browser Automation', 'Geolocation Spoofing', 'Dynamic Content Scraping'],
  },
  {
    id: 'orchestration',
    stage: 'Orchestration',
    tool: 'GitHub Actions / Airflow',
    description: 'To schedule your scraper to run automatically every hour without you touching it.',
    icon: Clock,
    color: 'bg-purple-500',
    features: ['Hourly Scheduling', 'Error Handling', 'Monitoring & Alerts'],
  },
  {
    id: 'storage',
    stage: 'Storage',
    tool: 'PostgreSQL + PostGIS',
    description: 'PostGIS is a spatial extension that helps you run queries like "Find avg price within 5km of Saket."',
    icon: Database,
    color: 'bg-green-500',
    features: ['Spatial Queries', 'Data Indexing', 'ACID Compliance'],
  },
  {
    id: 'transformation',
    stage: 'Transformation',
    tool: 'dbt (Data Build Tool)',
    description: 'Perfect for cleaning "dirty" scraper data (e.g., converting "Rs. 40" string to an integer 40).',
    icon: Settings,
    color: 'bg-orange-500',
    features: ['Data Cleaning', 'Price Normalization', 'Dimension Modeling'],
  },
  {
    id: 'visualization',
    stage: 'Visualization',
    tool: 'Streamlit / Tableau',
    description: 'To build that "Delhi Price Map" you mentioned.',
    icon: BarChart3,
    color: 'bg-pink-500',
    features: ['Interactive Maps', 'Price Comparisons', 'Real-time Dashboards'],
  },
];

export function PipelineSection() {
  return (
    <section id="pipeline" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            <Layers className="w-4 h-4 mr-2" />
            Data Engineering Pipeline
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            End-to-End Data Pipeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A production-ready data pipeline that keeps data clean, organized, and ready for analysis.
            Built with modern data engineering best practices.
          </p>
        </div>

        {/* Pipeline Flow */}
        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 via-orange-500 to-pink-500 -translate-y-1/2 z-0" />

          {/* Pipeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {pipelineStages.map((stage, index) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-yellow-500/50 transition-colors group">
                  <CardHeader className="pb-3">
                    <div
                      className={`w-12 h-12 ${stage.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <stage.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Stage {index + 1}
                    </div>
                    <CardTitle className="text-lg">{stage.stage}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="font-semibold text-sm text-yellow-600 dark:text-yellow-400 mb-2">
                      {stage.tool}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {stage.description}
                    </p>
                    <ul className="space-y-1">
                      {stage.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="text-xs text-muted-foreground flex items-center"
                        >
                          <CheckCircle2 className="w-3 h-3 mr-1 text-green-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                Pipeline Architecture
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-blue-500/20 px-4 py-2 rounded-lg">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  <span>Playwright Scraper</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center gap-2 bg-purple-500/20 px-4 py-2 rounded-lg">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>Airflow DAG</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-lg">
                  <Database className="w-4 h-4 text-green-400" />
                  <span>PostgreSQL + PostGIS</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center gap-2 bg-orange-500/20 px-4 py-2 rounded-lg">
                  <Settings className="w-4 h-4 text-orange-400" />
                  <span>dbt Models</span>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
                <div className="flex items-center gap-2 bg-pink-500/20 px-4 py-2 rounded-lg">
                  <BarChart3 className="w-4 h-4 text-pink-400" />
                  <span>Dashboard</span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
                <div className="bg-white/5 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Raw Data Layer</div>
                  <ul className="space-y-1">
                    <li>• Scraper output (JSON)</li>
                    <li>• Unstructured product data</li>
                    <li>• Location coordinates</li>
                  </ul>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Staging Layer</div>
                  <ul className="space-y-1">
                    <li>• stg_products (cleaned)</li>
                    <li>• stg_locations (PostGIS)</li>
                    <li>• stg_prices (numeric)</li>
                  </ul>
                </div>
                <div className="bg-white/5 p-4 rounded-lg">
                  <div className="font-semibold text-white mb-2">Analytics Layer</div>
                  <ul className="space-y-1">
                    <li>• dim_products</li>
                    <li>• dim_locations</li>
                    <li>• fct_prices</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
