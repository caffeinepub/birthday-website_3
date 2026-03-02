import { useState, useEffect } from 'react';
import { useGetContent, useAddContent, useUpdateText } from '../hooks/useQueries';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Edit2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

export function LoveLetterSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.4 });
  const { data: content } = useGetContent('love-letter');
  const addContent = useAddContent();
  const updateText = useUpdateText();
  const [isEditing, setIsEditing] = useState(false);
  const [letterText, setLetterText] = useState('');

  useEffect(() => {
    if (content) {
      setLetterText(content.text);
    } else if (!content && letterText === '') {
      setLetterText(
        'My dearest love,\n\nEvery moment with you is a gift. You bring light to my darkest days and joy to my heart. On this special day, I want you to know how deeply you are loved and cherished.\n\nHappy Birthday, my everything.\n\nWith all my love,\nYours forever'
      );
    }
  }, [content]);

  const handleSave = async () => {
    if (!letterText.trim()) return;

    try {
      if (content) {
        await updateText.mutateAsync({ id: 'love-letter', text: letterText });
      } else {
        await addContent.mutateAsync({ id: 'love-letter', text: letterText, image: null });
      }
      setIsEditing(false);
      toast.success('Letter saved!');
    } catch (error) {
      toast.error('Failed to save letter');
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 py-20"
      style={{
        backgroundImage: `url(/assets/generated/paper-texture.dim_1200x800.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gray-100/90" />
      
      <div
        ref={ref}
        className={`relative z-10 max-w-3xl w-full transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <h2 className="font-serif text-4xl md:text-6xl text-black text-center mb-12">
          A Letter to You
        </h2>

        {isEditing ? (
          <div className="space-y-4">
            <Textarea
              value={letterText}
              onChange={(e) => setLetterText(e.target.value)}
              className="min-h-[400px] bg-white/80 border-gray-300 !text-gray-900 text-lg resize-none font-sans placeholder:text-gray-500"
              placeholder="Write your heartfelt letter here..."
            />
            <div className="flex gap-3 justify-center">
              <Button onClick={handleSave} className="bg-black text-white hover:bg-gray-800">
                Save
              </Button>
              <Button
                onClick={() => {
                  setIsEditing(false);
                  if (content) setLetterText(content.text);
                }}
                variant="outline"
                className="border-gray-400 text-black hover:bg-gray-100"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative group">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-luxury border border-gray-300">
              <p className="font-sans text-2xl md:text-3xl text-gray-900 leading-relaxed whitespace-pre-wrap">
                {letterText}
              </p>
            </div>
            <button
              onClick={() => setIsEditing(true)}
              className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white p-3 rounded-full shadow-lg"
            >
              <Edit2 className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
