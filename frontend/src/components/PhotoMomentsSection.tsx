import { useState, useEffect } from 'react';
import { useGetAllContent, useAddContent, useUpdateImage, useDeleteContent } from '../hooks/useQueries';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalBlob } from '../backend';
import { Plus, Upload, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PhotoItemProps {
  id: string;
  image?: ExternalBlob;
}

function PhotoItem({ id, image }: PhotoItemProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const updateImage = useUpdateImage();
  const deleteContent = useDeleteContent();
  const [uploadProgress, setUploadProgress] = useState(0);
  const [scale, setScale] = useState(1);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape' | 'square'>('landscape');

  // Detect image orientation
  useEffect(() => {
    if (!image) return;

    const img = new Image();
    img.src = image.getDirectURL();
    
    img.onload = () => {
      const aspectRatio = img.width / img.height;
      
      if (aspectRatio < 0.95) {
        setOrientation('portrait');
      } else if (aspectRatio > 1.05) {
        setOrientation('landscape');
      } else {
        setOrientation('square');
      }
    };
  }, [image]);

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
      toast.success('Photo updated!');
    } catch (error) {
      toast.error('Failed to upload photo');
      setUploadProgress(0);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteContent.mutateAsync(id);
      toast.success('Photo deleted!');
    } catch (error) {
      toast.error('Failed to delete photo');
    }
  };

  // Zoom effect on scroll
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setScale(1.05), 100);
      return () => clearTimeout(timer);
    } else {
      setScale(1);
    }
  }, [isVisible]);

  // Dynamic container classes based on orientation
  const getContainerClasses = () => {
    if (orientation === 'portrait') {
      return 'w-full max-w-2xl aspect-[3/4]';
    } else if (orientation === 'landscape') {
      return 'w-full max-w-5xl aspect-[16/9]';
    } else {
      return 'w-full max-w-3xl aspect-square';
    }
  };

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 py-20 bg-black relative overflow-hidden"
    >
      <div
        className={`relative group ${getContainerClasses()} transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        {image ? (
          <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-luxury">
            <img
              src={image.getDirectURL()}
              alt="Memory"
              className="w-full h-full object-cover transition-transform duration-700"
              style={{ transform: `scale(${scale})` }}
            />
            <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleDelete}
                className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 transition-colors shadow-lg"
                disabled={deleteContent.isPending}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <label className="absolute top-4 right-4 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white text-black p-3 rounded-full shadow-lg hover:bg-gray-200 transition-colors">
                <Upload className="w-5 h-5" />
              </div>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        ) : (
          <div className="w-full h-full bg-gray-900 rounded-2xl flex flex-col items-center justify-center gap-4">
            <span className="text-gray-500 font-body">No photo yet</span>
            <label className="cursor-pointer">
              <div className="bg-white text-black px-6 py-3 rounded-full shadow-lg hover:bg-gray-200 transition-colors">
                <Upload className="w-5 h-5 inline mr-2" />
                Upload Photo
              </div>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        )}
        {uploadProgress > 0 && uploadProgress < 100 && (
          <div className="absolute bottom-4 left-4 right-4 bg-black/80 rounded-full h-2">
            <div className="bg-white h-full rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
          </div>
        )}
      </div>
    </div>
  );
}

export function PhotoMomentsSection() {
  const { data: allContent = [] } = useGetAllContent();
  const addContent = useAddContent();

  const photos = allContent.filter((c) => c.id.startsWith('photo-'));

  const handleAddPhoto = async () => {
    try {
      const newId = `photo-${Date.now()}`;
      await addContent.mutateAsync({ id: newId, text: '', image: null });
      toast.success('Photo slot added!');
    } catch (error) {
      toast.error('Failed to add photo slot');
    }
  };

  return (
    <section className="relative bg-black">
      <div className="text-center py-20">
        <h2 className="font-serif text-4xl md:text-6xl text-white mb-4">Our Favorite Moments</h2>
        <p className="text-gray-400 text-lg font-body">Captured memories that make my heart smile</p>
      </div>

      {photos.map((photo) => (
        <PhotoItem key={photo.id} id={photo.id} image={photo.image} />
      ))}

      <div className="text-center py-20">
        <Button
          onClick={handleAddPhoto}
          className="bg-white text-black hover:bg-gray-200"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Photo
        </Button>
      </div>
    </section>
  );
}
