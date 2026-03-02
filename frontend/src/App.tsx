import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HeroSection } from './components/HeroSection';
import { OurJourneySection } from './components/OurJourneySection';
import { FavoritePersonSection } from './components/FavoritePersonSection';
import { PhotoMomentsSection } from './components/PhotoMomentsSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { CountdownTimer } from './components/CountdownTimer';
import { FinalRevealSection } from './components/FinalRevealSection';
import { SettingsPanel } from './components/SettingsPanel';
import { BackgroundMusic } from './components/BackgroundMusic';
import { Toaster } from '@/components/ui/sonner';
import { Heart } from 'lucide-react';

const queryClient = new QueryClient();

function App() {
  const appIdentifier = encodeURIComponent(window.location.hostname || 'birthday-website');

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-burgundy text-champagne">
        <HeroSection />
        <OurJourneySection />
        <FavoritePersonSection />
        <PhotoMomentsSection />
        <LoveLetterSection />
        <CountdownTimer />
        <FinalRevealSection />
        <SettingsPanel />
        <BackgroundMusic />
        
        <footer className="bg-burgundy/90 border-t border-gold/20 py-6 text-center">
          <p className="text-champagne/70 text-sm">
            © {new Date().getFullYear()} • Built with <Heart className="inline w-3 h-3 text-gold fill-gold" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-champagne transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}

export default App;
