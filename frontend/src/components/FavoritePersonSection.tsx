import { useState } from 'react';
import { useGetAllContent, useAddContent, useUpdateText, useDeleteContent } from '../hooks/useQueries';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface QuoteItemProps {
  id: string;
  text: string;
}

function QuoteItem({ id, text }: QuoteItemProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.4 });
  const updateText = useUpdateText();
  const deleteContent = useDeleteContent();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(text);

  const handleSave = async () => {
    try {
      await updateText.mutateAsync({ id, text: editedText });
      setIsEditing(false);
      toast.success('Quote updated!');
    } catch (error) {
      toast.error('Failed to update quote');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteContent.mutateAsync(id);
      toast.success('Quote deleted!');
    } catch (error) {
      toast.error('Failed to delete quote');
    }
  };

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-20 relative bg-gray-900"
    >
      <div
        className={`relative z-10 max-w-3xl transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {isEditing ? (
          <div className="space-y-4">
            <Textarea
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="min-h-[200px] bg-black/50 border-white/30 text-white text-2xl text-center resize-none font-serif"
            />
            <div className="flex gap-3 justify-center">
              <Button onClick={handleSave} className="bg-white text-black hover:bg-gray-200">
                Save
              </Button>
              <Button
                onClick={() => {
                  setIsEditing(false);
                  setEditedText(text);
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
            <blockquote className="font-serif text-2xl md:text-4xl text-white text-center leading-relaxed">
              "{text}"
            </blockquote>
            <div className="absolute -top-4 -right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleDelete}
                className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 transition-colors shadow-lg"
                disabled={deleteContent.isPending}
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsEditing(true)}
                className="bg-white text-black p-3 rounded-full hover:bg-gray-200 transition-colors shadow-lg"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function FavoritePersonSection() {
  const { data: allContent = [] } = useGetAllContent();
  const addContent = useAddContent();
  const [isAdding, setIsAdding] = useState(false);
  const [newText, setNewText] = useState('');

  const quotes = allContent.filter((c) => c.id.startsWith('quote-'));

  const handleAdd = async () => {
    if (!newText.trim()) return;

    try {
      const newId = `quote-${Date.now()}`;
      await addContent.mutateAsync({ id: newId, text: newText, image: null });
      setNewText('');
      setIsAdding(false);
      toast.success('Quote added!');
    } catch (error) {
      toast.error('Failed to add quote');
    }
  };

  return (
    <section className="relative">
      <div className="text-center py-20 bg-gray-900">
        <div className="relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl text-white mb-4">Why You're My Favorite Person</h2>
          <p className="text-gray-400 text-lg font-body">Words that capture my heart</p>
        </div>
      </div>

      {quotes.map((quote) => (
        <QuoteItem key={quote.id} id={quote.id} text={quote.text} />
      ))}

      {isAdding ? (
        <div className="min-h-screen flex items-center justify-center px-6 py-20 relative bg-gray-900">
          <div className="relative z-10 max-w-2xl w-full">
            <Textarea
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Add a heartfelt quote..."
              className="min-h-[200px] bg-black/50 border-white/30 text-white text-2xl text-center resize-none font-serif mb-4"
            />
            <div className="flex gap-3 justify-center">
              <Button onClick={handleAdd} className="bg-white text-black hover:bg-gray-200">
                Add Quote
              </Button>
              <Button
                onClick={() => {
                  setIsAdding(false);
                  setNewText('');
                }}
                variant="outline"
                className="border-white/50 text-white hover:bg-black/30"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-900">
          <div className="relative z-10">
            <Button
              onClick={() => setIsAdding(true)}
              className="bg-white text-black hover:bg-gray-200"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Quote
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
