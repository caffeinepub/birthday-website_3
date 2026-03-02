import { useState, useCallback } from 'react';

interface UseVideoAudioExtractionResult {
  extractAudio: (videoFile: File) => Promise<Blob>;
  isExtracting: boolean;
  progress: number;
  error: string | null;
}

export function useVideoAudioExtraction(): UseVideoAudioExtractionResult {
  const [isExtracting, setIsExtracting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const extractAudio = useCallback(async (videoFile: File): Promise<Blob> => {
    setIsExtracting(true);
    setProgress(0);
    setError(null);

    try {
      // Create video element
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      // Load video file
      const videoUrl = URL.createObjectURL(videoFile);
      video.src = videoUrl;

      // Wait for video to load
      await new Promise<void>((resolve, reject) => {
        video.onloadedmetadata = () => resolve();
        video.onerror = () => reject(new Error('Failed to load video file'));
      });

      setProgress(20);

      // Create audio context
      const audioContext = new AudioContext();
      
      // Create media element source
      const source = audioContext.createMediaElementSource(video);
      
      // Create destination for recording
      const destination = audioContext.createMediaStreamDestination();
      source.connect(destination);
      
      setProgress(40);

      // Set up MediaRecorder
      const mediaRecorder = new MediaRecorder(destination.stream, {
        mimeType: 'audio/webm;codecs=opus',
      });

      const audioChunks: Blob[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      // Start recording and play video
      mediaRecorder.start();
      video.play();

      setProgress(60);

      // Wait for video to finish playing
      await new Promise<void>((resolve) => {
        video.onended = () => {
          mediaRecorder.stop();
          resolve();
        };
      });

      setProgress(80);

      // Wait for final data
      await new Promise<void>((resolve) => {
        mediaRecorder.onstop = () => resolve();
      });

      // Create final audio blob
      const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });

      setProgress(100);

      // Cleanup
      URL.revokeObjectURL(videoUrl);
      video.remove();
      await audioContext.close();

      setIsExtracting(false);
      return audioBlob;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to extract audio from video';
      setError(errorMessage);
      setIsExtracting(false);
      throw new Error(errorMessage);
    }
  }, []);

  return {
    extractAudio,
    isExtracting,
    progress,
    error,
  };
}
