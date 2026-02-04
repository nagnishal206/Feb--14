export interface LetterData {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  startPosition: 'top' | 'bottom' | 'left' | 'right';
}

export type AppScreen = 'intro' | 'desk' | 'final';

export interface MusicState {
  isPlaying: boolean;
  isMuted: boolean;
}