import { useState } from 'react';
import { useGetAllContent, useAddContent, useUpdateText, useUpdateImage, useDeleteContent } from '../hooks/useQueries';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalBlob } from '../backend';
import { Plus, Edit2, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface MemoryItemProps {
  id: string;
  text: string;
  image?: ExternalBlob;
  index: number;
}

function MemoryItem({ id, text, image, index }: MemoryItemProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const updateText = useUpdateText();
  const updateImage = useUpdateImage();
  const deleteContent = useDeleteContent();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(text);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleSave = async () => {
    try {
      await updateText.mutateAsync({ id, text: editedText });
      setIsEditing(false);
      toast.success('Memory updated!');
    } catch (error) {
      toast.error('Failed to update memory');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });
      
      await updateImage.mutateAsync({ id, image: blob });
      setUploadProgress(0);
      toast.success('Image updated!');
    } catch (error) {
      toast.error('Failed to upload image');
      setUploadProgress(0);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteContent.mutateAsync(id);
      toast.success('Memory deleted!');
    } catch (error) {
      toast.error('Failed to delete memory');
    }
  };

  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`min-h-screen flex items-center justify-center px-6 py-20 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className={`max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center ${isEven ? '' : 'md:grid-flow-dense'}`}>
        {/* Image */}
        <div className={`relative group ${isEven ? '' : 'md:col-start-2'}`}>
          {image ? (
            <img
              src={image.getDirectURL()}
              alt="Memory"
              className="w-full h-96 object-cover rounded-2xl shadow-luxury"
            />
          ) : (
            <div className="w-full h-96 bg-gray-900 rounded-2xl flex items-center justify-center">
              <span className="text-gray-500">No image yet</span>
            </div>
          )}
          <label className="absolute top-4 right-4 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-200 transition-colors">
              <Upload className="w-5 h-5" />
            </div>
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="absolute bottom-4 left-4 right-4 bg-black/80 rounded-full h-2">
              <div className="bg-white h-full rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
            </div>
          )}
        </div>

        {/* Text */}
        <div className={isEven ? '' : 'md:col-start-1 md:row-start-1'}>
          {isEditing ? (
            <div className="space-y-4">
              <Textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="min-h-[200px] bg-gray-900 border-gray-700 text-white text-lg resize-none font-body"
              />
              <div className="flex gap-3">
                <Button onClick={handleSave} className="bg-white text-black hover:bg-gray-200">
                  Save
                </Button>
                <Button
                  onClick={() => {
                    setIsEditing(false);
                    setEditedText(text);
                  }}
                  variant="outline"
                  className="border-gray-700 text-white hover:bg-gray-900"
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="relative group">
              <p className="text-white text-lg md:text-xl leading-relaxed font-body">
                {text}
              </p>
              <div className="absolute -top-2 -right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={handleDelete}
                  className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
                  disabled={deleteContent.isPending}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <Edit2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function OurJourneySection() {
  const { data: allContent = [] } = useGetAllContent();
  const addContent = useAddContent();

  const memories = allContent.filter((c) => c.id.startsWith('memory-'));

  const handleAddMemory = async () => {
    try {
      const newId = `memory-${Date.now()}`;
      await addContent.mutateAsync({ id: newId, text: 'Add your memory here...', image: null });
      toast.success('Memory added!');
    } catch (error) {
      toast.error('Failed to add memory');
    }
  };

  return (
    <section className="relative bg-black">
      <div className="text-center py-20">
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-4">Our Journey Together</h2>
        <p className="text-gray-400 text-lg font-body">Moments that define us</p>
      </div>

      {memories.map((memory, index) => (
        <MemoryItem key={memory.id} id={memory.id} text={memory.text} image={memory.image} index={index} />
      ))}

      <div className="text-center py-20">
        <Button
          onClick={handleAddMemory}
          className="bg-white text-black hover:bg-gray-200"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Memory
        </Button>
      </div>
    </section>
  );
}
