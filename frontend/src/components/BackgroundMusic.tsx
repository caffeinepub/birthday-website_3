import { useEffect, useRef, useState } from 'react';
import { useGetSettings, useMusicQuery } from '../hooks/useQueries';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BackgroundMusic() {
  const { data: settings } = useGetSettings();
  const { data: musicBlob, isLoading } = useMusicQuery();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  // Update audio source when music blob changes
  useEffect(() => {
    if (musicBlob) {
      const url = musicBlob.getDirectURL();
      setAudioUrl(url);
    } else {
      setAudioUrl(null);
    }
  }, [musicBlob]);

  useEffect(() => {
    if (!audioRef.current || !audioUrl) return;

    if (settings?.musicEnabled && !isPlaying) {
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked by browser
        setIsPlaying(false);
      });
      setIsPlaying(true);
    } else if (!settings?.musicEnabled && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [settings?.musicEnabled, audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  };

  if (isLoading) {
    return null;
  }

  if (!audioUrl) {
    return (
      <div className="fixed bottom-6 left-6 z-50 bg-burgundy/90 border border-gold/30 text-champagne px-4 py-3 rounded-lg shadow-luxury max-w-xs">
        <p className="text-sm">
          No music uploaded yet. Upload music via the settings panel to enable background music.
        </p>
      </div>
    );
  }

  return (
    <>
      <audio ref={audioRef} loop>
        <source src={audioUrl} type="audio/mpeg" />
      </audio>

      {settings?.musicEnabled && (
        <Button
          onClick={togglePlay}
          size="icon"
          variant="outline"
          className="fixed bottom-6 left-6 z-50 bg-burgundy/80 border-gold/30 text-gold hover:bg-burgundy hover:text-champagne shadow-luxury rounded-full w-12 h-12"
        >
          {isPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </Button>
      )}
    </>
  );
}
