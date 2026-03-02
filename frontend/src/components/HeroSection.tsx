import { useState, useEffect } from 'react';
import { useGetContent, useAddContent, useUpdateText } from '../hooks/useQueries';
import { LightFlare } from './LightFlare';

export function HeroSection() {
  const { data: content } = useGetContent('hero-name');
  const addContent = useAddContent();
  const updateText = useUpdateText();
  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (content) {
      setName(content.text);
    } else if (!content && name === '') {
      setName('My Love');
    }
  }, [content]);

  const handleSave = async () => {
    if (!name.trim()) return;
    
    try {
      if (content) {
        await updateText.mutateAsync({ id: 'hero-name', text: name });
      } else {
        await addContent.mutateAsync({ id: 'hero-name', text: name, image: null });
      }
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save name:', error);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Black to dark gray gradient background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"
      />

      <LightFlare />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 animate-fade-in leading-tight">
          Happy Birthday,
          <br />
          <span className="text-gray-200">My Love</span>
        </h1>
        
        {isEditing ? (
          <div className="flex flex-col items-center gap-4">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="font-serif text-3xl md:text-5xl text-center bg-black/50 text-white border-2 border-white/50 rounded-lg px-6 py-3 focus:outline-none focus:border-white transition-colors"
              placeholder="Enter name..."
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  if (content) setName(content.text);
                }}
                className="px-6 py-2 bg-black/50 text-white border border-white/50 rounded-lg hover:bg-black transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <h2
            onClick={() => setIsEditing(true)}
            className="font-serif text-3xl md:text-5xl text-gray-100 cursor-pointer hover:text-white transition-colors animate-fade-in-delay"
          >
            {name || 'My Love'}
          </h2>
        )}
      </div>
    </section>
  );
}
