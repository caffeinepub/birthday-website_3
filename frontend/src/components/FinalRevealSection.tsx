import { useState, useEffect } from 'react';
import { useGetContent, useAddContent, useUpdateText } from '../hooks/useQueries';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Heart, Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function FinalRevealSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.5 });
  const { data: content } = useGetContent('final-reveal');
  const addContent = useAddContent();
  const updateText = useUpdateText();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showError, setShowError] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [revealText, setRevealText] = useState('');

  useEffect(() => {
    if (content) {
      setRevealText(content.text);
    } else if (!content && revealText === '') {
      setRevealText('You are my everything. Happy Birthday, my love! 💕');
    }
  }, [content]);

  useEffect(() => {
    if (isVisible && !isRevealed && isUnlocked) {
      const timer = setTimeout(() => setIsRevealed(true), 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, isUnlocked]);

  const validateAnswer = (answer: string): boolean => {
    const normalized = answer.toLowerCase().trim();
    
    // Direct match
    if (normalized === '28 sep 2024') return true;
    
    // Alternative formats
    const datePatterns = [
      /^28\s*sep(?:tember)?\s*2024$/i,
      /^28[\/\-\.]09[\/\-\.]2024$/,
      /^2024[\/\-\.]09[\/\-\.]28$/,
      /^09[\/\-\.]28[\/\-\.]2024$/,
      /^28\s*september\s*2024$/i,
    ];
    
    return datePatterns.some(pattern => pattern.test(normalized));
  };

  const handleSubmitAnswer = () => {
    if (validateAnswer(userAnswer)) {
      setIsUnlocked(true);
      setShowError(false);
      toast.success('Unlocked! 💕');
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmitAnswer();
    }
  };

  const handleSave = async () => {
    if (!revealText.trim()) return;

    try {
      if (content) {
        await updateText.mutateAsync({ id: 'final-reveal', text: revealText });
      } else {
        await addContent.mutateAsync({ id: 'final-reveal', text: revealText, image: null });
      }
      setIsEditing(false);
      toast.success('Message saved!');
    } catch (error) {
      toast.error('Failed to save message');
    }
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-t from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Animated hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-white/10 floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${20 + Math.random() * 40}px`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        {!isUnlocked ? (
          <div
            className={`text-center transition-all duration-1000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
              One Last Thing...
            </h2>
            <p className={`text-gray-300 text-xl mb-8 ${showError ? 'animate-shake' : ''}`}>
              What was the date you were most happy at?
            </p>
            <div className="max-w-md mx-auto space-y-4">
              <Input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter the date..."
                className="bg-black/50 border-white/30 text-white text-center text-lg"
              />
              {showError && (
                <p className="text-red-400 text-sm animate-fade-in">
                  Not quite right. Try again! 💭
                </p>
              )}
              <Button
                onClick={handleSubmitAnswer}
                className="w-full bg-white text-black hover:bg-gray-200"
              >
                Unlock
              </Button>
            </div>
          </div>
        ) : (
          <div
            className={`text-center transition-all duration-1000 ${
              isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            {isEditing ? (
              <div className="space-y-4">
                <Textarea
                  value={revealText}
                  onChange={(e) => setRevealText(e.target.value)}
                  className="min-h-[200px] bg-black/50 border-white/30 text-white text-2xl text-center resize-none font-serif"
                />
                <div className="flex gap-3 justify-center">
                  <Button onClick={handleSave} className="bg-white text-black hover:bg-gray-200">
                    Save
                  </Button>
                  <Button
                    onClick={() => {
                      setIsEditing(false);
                      if (content) setRevealText(content.text);
                    }}
                    variant="outline"
                    className="border-white/50 text-white hover:bg-black/30"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative group">
                <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-12 shadow-luxury border border-white/20 glow-effect">
                  <p className="font-serif text-3xl md:text-5xl text-white leading-relaxed">
                    {revealText}
                  </p>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-black p-3 rounded-full shadow-lg"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
