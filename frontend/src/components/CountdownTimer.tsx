import { useState, useEffect } from 'react';
import { useGetContent, useAddContent, useUpdateText } from '../hooks/useQueries';
import { useCountdown } from '../hooks/useCountdown';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export function CountdownTimer() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.4 });
  const { data: content } = useGetContent('countdown-date');
  const addContent = useAddContent();
  const updateText = useUpdateText();
  const [isEditing, setIsEditing] = useState(false);
  const [dateString, setDateString] = useState('');
  const [targetDate, setTargetDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));

  useEffect(() => {
    if (content && content.text) {
      const date = new Date(content.text);
      if (!isNaN(date.getTime())) {
        setTargetDate(date);
        setDateString(content.text.split('T')[0]);
      }
    }
  }, [content]);

  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetDate);

  const handleSave = async () => {
    if (!dateString) return;

    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        toast.error('Invalid date');
        return;
      }

      const isoString = date.toISOString();
      if (content) {
        await updateText.mutateAsync({ id: 'countdown-date', text: isoString });
      } else {
        await addContent.mutateAsync({ id: 'countdown-date', text: isoString, image: null });
      }
      setTargetDate(date);
      setIsEditing(false);
      toast.success('Date updated!');
    } catch (error) {
      toast.error('Failed to save date');
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div
        ref={ref}
        className={`text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
          {isExpired ? 'Happy Birthday!' : 'Counting Down'}
        </h2>

        {!isExpired && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-12">
            {[
              { value: days, label: 'Days' },
              { value: hours, label: 'Hours' },
              { value: minutes, label: 'Minutes' },
              { value: seconds, label: 'Seconds' },
            ].map((item) => (
              <div key={item.label} className="countdown-item">
                <div className="bg-black/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border-2 border-white/30 shadow-luxury">
                  <div className="text-5xl md:text-7xl font-serif text-white mb-2">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <div className="text-gray-400 text-sm md:text-base uppercase tracking-wider font-body">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {isEditing ? (
          <div className="max-w-md mx-auto space-y-4">
            <Input
              type="date"
              value={dateString}
              onChange={(e) => setDateString(e.target.value)}
              className="bg-black/50 border-white/30 text-white"
            />
            <div className="flex gap-3 justify-center">
              <Button onClick={handleSave} className="bg-white text-black hover:bg-gray-200">
                Save
              </Button>
              <Button
                onClick={() => setIsEditing(false)}
                variant="outline"
                className="border-white/50 text-white hover:bg-black/30"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            onClick={() => {
              setIsEditing(true);
              if (!dateString) {
                setDateString(targetDate.toISOString().split('T')[0]);
              }
            }}
            variant="outline"
            className="border-white/50 text-white hover:bg-black/30"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Change Date
          </Button>
        )}
      </div>
    </section>
  );
}
