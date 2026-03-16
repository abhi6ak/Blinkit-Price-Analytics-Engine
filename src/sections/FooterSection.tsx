import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Database,
  MapPin,
  BarChart3,
  Code2,
} from 'lucide-react';

const techStack = [
  { name: 'Playwright', category: 'Scraping' },
  { name: 'Python', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'PostGIS', category: 'Spatial' },
  { name: 'dbt', category: 'Transformation' },
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Styling' },
];

const resources = [
  { name: 'GitHub Repository', icon: Github, href: '#' },
  { name: 'Documentation', icon: ExternalLink, href: '#' },
  { name: 'API Reference', icon: Code2, href: '#' },
  { name: 'Data Dictionary', icon: Database, href: '#' },
];

export function FooterSection() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">B</span>
              </div>
              <span className="font-bold text-xl">Blinkit Analytics</span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md">
              A comprehensive data engineering project that demonstrates end-to-end pipeline
              development, from web scraping to interactive visualization. Built for Data Analyst
              portfolio showcasing.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Github className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="border-slate-700 hover:bg-slate-800">
                <Mail className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-yellow-500" />
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge
                  key={tech.name}
                  variant="secondary"
                  className="bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  {tech.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-yellow-500" />
              Resources
            </h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <a
                    href={resource.href}
                    className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors"
                  >
                    <resource.icon className="w-4 h-4" />
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pipeline Summary */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {[
              { icon: MapPin, label: 'Ingestion', tool: 'Playwright' },
              { icon: Code2, label: 'Orchestration', tool: 'Airflow' },
              { icon: Database, label: 'Storage', tool: 'PostgreSQL' },
              { icon: BarChart3, label: 'Transform', tool: 'dbt' },
              { icon: ExternalLink, label: 'Visualize', tool: 'React' },
            ].map((step, index) => (
              <div key={index} className="bg-slate-800/50 rounded-lg p-4">
                <step.icon className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                <div className="text-sm font-medium">{step.label}</div>
                <div className="text-xs text-slate-400">{step.tool}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400">
            © 2024 Blinkit Analytics. Built for Data Analyst Portfolio.
          </p>
          <p className="text-sm text-slate-400">
            Data sourced from{' '}
            <a
              href="https://blinkit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-500 hover:underline"
            >
              Blinkit
            </a>{' '}
            for educational purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
