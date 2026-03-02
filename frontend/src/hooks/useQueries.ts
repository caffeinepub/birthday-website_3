import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Content, Settings } from '../backend';
import { ExternalBlob } from '../backend';

export function useGetAllContent() {
  const { actor, isFetching } = useActor();

  return useQuery<Content[]>({
    queryKey: ['content'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContent();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetContent(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Content | null>({
    queryKey: ['content', id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getContent(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetSettings() {
  const { actor, isFetching } = useActor();

  return useQuery<Settings>({
    queryKey: ['settings'],
    queryFn: async () => {
      if (!actor) return { musicEnabled: true };
      return actor.getSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMusicQuery() {
  const { actor, isFetching } = useActor();

  return useQuery<ExternalBlob | null>({
    queryKey: ['music'],
    queryFn: async () => {
      if (!actor) return null;
      const content = await actor.getContent('background-music');
      return content?.music ?? null;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUploadMusicMutation(onProgress?: (percentage: number) => void) {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error('Actor not initialized');
      
      const arrayBuffer = await file.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      
      let blob = ExternalBlob.fromBytes(bytes);
      if (onProgress) {
        blob = blob.withUploadProgress(onProgress);
      }

      // Check if content exists, if not create it
      const existingContent = await actor.getContent('background-music');
      if (!existingContent) {
        await actor.addContent('background-music', '', null);
      }
      
      await actor.updateMusic('background-music', blob);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['music'] });
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

export function useAddContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, text, image }: { id: string; text: string; image: ExternalBlob | null }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addContent(id, text, image);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

export function useUpdateText() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, text }: { id: string; text: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateText(id, text);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

export function useUpdateImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, image }: { id: string; image: ExternalBlob }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateImage(id, image);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

export function useDeleteContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.deleteContent(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content'] });
    },
  });
}

export function useToggleMusic() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.toggleMusic();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });
}
