import { useEffect, useState } from 'react';
import { HeroSection } from './sections/HeroSection';
import { PipelineSection } from './sections/PipelineSection';
import { DelhiMapSection } from './sections/DelhiMapSection';
import { AnalyticsSection } from './sections/AnalyticsSection';
import { DataTableSection } from './sections/DataTableSection';
import { FooterSection } from './sections/FooterSection';
import { Navbar } from './components/Navbar';
import { Toaster } from '@/components/ui/sonner';
import SimpleBlinkitDashboard from './components/SimpleBlinkitDashboard';
import { Button } from '@/components/ui/button';
import { BarChart3, Activity } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showRealtimeDashboard, setShowRealtimeDashboard] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'pipeline', 'map', 'analytics', 'data'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Toggle Button */}
      <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50">
        <Button
          onClick={() => setShowRealtimeDashboard(!showRealtimeDashboard)}
          className={`flex items-center space-x-3 shadow-2xl px-8 py-4 text-xl font-bold border-4 border-white rounded-full ${
            showRealtimeDashboard 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 animate-pulse shadow-green-300 shadow-2xl'
          }`}
        >
          {showRealtimeDashboard ? (
            <>
              <BarChart3 className="h-5 w-5" />
              <span>Static View</span>
            </>
          ) : (
            <>
              <Activity className="h-5 w-5" />
              <span>🔴 LIVE DATA - CLICK ME</span>
            </>
          )}
        </Button>
      </div>

      {/* Real-time Dashboard */}
      {showRealtimeDashboard ? (
        <SimpleBlinkitDashboard />
      ) : (
        <>
          <Navbar activeSection={activeSection} />
          <main>
            <HeroSection />
            <PipelineSection />
            <DelhiMapSection />
            <AnalyticsSection />
            <DataTableSection />
          </main>
          <FooterSection />
        </>
      )}
      <Toaster />
    </div>
  );
}

export default App;
