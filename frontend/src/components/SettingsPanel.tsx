import { useState, useRef } from 'react';
import { Settings, Upload, Check, AlertCircle, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useGetSettings, useToggleMusic, useUploadMusicMutation } from '../hooks/useQueries';
import { useVideoAudioExtraction } from '../hooks/useVideoAudioExtraction';
import { toast } from 'sonner';

export function SettingsPanel() {
  const { data: settings } = useGetSettings();
  const toggleMusic = useToggleMusic();
  const [isOpen, setIsOpen] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const uploadMusicMutation = useUploadMusicMutation((percentage) => {
    setUploadProgress(percentage);
  });

  const { extractAudio, isExtracting, progress: extractionProgress } = useVideoAudioExtraction();

  const handleToggleMusic = async () => {
    try {
      await toggleMusic.mutateAsync();
    } catch (error) {
      console.error('Failed to toggle music:', error);
    }
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'];
    if (!validTypes.includes(file.type)) {
      setUploadStatus('error');
      toast.error('Invalid file type. Please upload MP3, WAV, or OGG files.');
      setTimeout(() => setUploadStatus('idle'), 3000);
      return;
    }

    setUploadStatus('uploading');
    setUploadProgress(0);

    try {
      await uploadMusicMutation.mutateAsync(file);
      setUploadStatus('success');
      toast.success('Music uploaded successfully!');
      setTimeout(() => {
        setUploadStatus('idle');
        setUploadProgress(0);
      }, 3000);
    } catch (error) {
      console.error('Failed to upload music:', error);
      setUploadStatus('error');
      toast.error('Upload failed. Please try again.');
      setTimeout(() => setUploadStatus('idle'), 3000);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleVideoSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo'];
    if (!validTypes.includes(file.type)) {
      toast.error('Invalid video format. Please upload MP4, WebM, MOV, or AVI files.');
      return;
    }

    try {
      toast.info('Extracting audio from video...');
      
      // Extract audio from video
      const audioBlob = await extractAudio(file);
      
      toast.success('Audio extracted successfully! Uploading...');

      // Convert blob to File for upload
      const audioFile = new File([audioBlob], 'extracted-audio.webm', { type: 'audio/webm' });

      setUploadStatus('uploading');
      setUploadProgress(0);

      // Upload the extracted audio
      await uploadMusicMutation.mutateAsync(audioFile);
      
      setUploadStatus('success');
      toast.success('Audio uploaded successfully!');
      
      setTimeout(() => {
        setUploadStatus('idle');
        setUploadProgress(0);
      }, 3000);

    } catch (error) {
      console.error('Failed to extract or upload audio:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to process video');
      setUploadStatus('error');
      setTimeout(() => setUploadStatus('idle'), 3000);
    }

    // Reset file input
    if (videoInputRef.current) {
      videoInputRef.current.value = '';
    }
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            size="icon"
            className="fixed bottom-6 right-6 z-50 bg-white text-black hover:bg-gray-200 shadow-luxury rounded-full w-14 h-14"
          >
            <Settings className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-black border-white/30 text-white overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="text-white font-serif text-2xl">Settings</SheetTitle>
          </SheetHeader>
          
          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="music-toggle" className="text-white text-lg">
                Background Music
              </Label>
              <Switch
                id="music-toggle"
                checked={settings?.musicEnabled ?? true}
                onCheckedChange={handleToggleMusic}
                className="data-[state=checked]:bg-white"
              />
            </div>

            <div className="pt-6 border-t border-white/20">
              <Label className="text-white text-lg mb-3 block">
                Upload Music
              </Label>
              <p className="text-gray-400 text-sm mb-4">
                Upload an audio file (MP3, WAV, or OGG) to play as background music.
              </p>
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".mp3,.wav,.ogg,audio/mpeg,audio/mp3,audio/wav,audio/ogg"
                onChange={handleFileSelect}
                className="hidden"
                id="music-upload"
              />
              
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadStatus === 'uploading' || isExtracting}
                className="w-full bg-white/20 text-white hover:bg-white/30 border border-white/30"
              >
                <Upload className="w-4 h-4 mr-2" />
                {uploadStatus === 'uploading' ? 'Uploading...' : 'Choose Audio File'}
              </Button>

              {uploadStatus === 'uploading' && (
                <div className="mt-4 space-y-2">
                  <Progress value={uploadProgress} className="h-2" />
                  <p className="text-gray-400 text-sm text-center">
                    {uploadProgress}% uploaded
                  </p>
                </div>
              )}

              {uploadStatus === 'success' && (
                <div className="mt-4 flex items-center gap-2 text-white">
                  <Check className="w-5 h-5" />
                  <p className="text-sm">Music uploaded successfully!</p>
                </div>
              )}

              {uploadStatus === 'error' && (
                <div className="mt-4 flex items-center gap-2 text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  <p className="text-sm">Upload failed. Please try again.</p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/20">
              <Label className="text-white text-lg mb-3 block">
                Extract Audio from Video
              </Label>
              <p className="text-gray-400 text-sm mb-4">
                Select a video file to extract its audio and use it as background music.
              </p>
              
              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime,video/x-msvideo,.mp4,.webm,.mov,.avi"
                onChange={handleVideoSelect}
                className="hidden"
                id="video-upload"
              />
              
              <Button
                onClick={() => videoInputRef.current?.click()}
                disabled={uploadStatus === 'uploading' || isExtracting}
                className="w-full bg-white/20 text-white hover:bg-white/30 border border-white/30"
              >
                <Video className="w-4 h-4 mr-2" />
                {isExtracting ? 'Extracting Audio...' : 'Choose Video File'}
              </Button>

              {isExtracting && (
                <div className="mt-4 space-y-2">
                  <Progress value={extractionProgress} className="h-2" />
                  <p className="text-gray-400 text-sm text-center">
                    {extractionProgress}% extracted
                  </p>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-white/20">
              <p className="text-gray-400 text-sm">
                Click on any text to edit it. Hover over images to upload new ones.
              </p>
            </div>

            <div className="pt-6 border-t border-white/20">
              <h3 className="text-white font-serif text-lg mb-3">Tips</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>• All changes are saved automatically</li>
                <li>• Add new memories, quotes, and photos using the + buttons</li>
                <li>• Scroll through each section to see animations</li>
                <li>• The countdown timer updates in real-time</li>
              </ul>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
