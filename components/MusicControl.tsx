import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MUSIC_URL } from '../constants';

interface MusicControlProps {
  isPlaying: boolean;
  isMuted: boolean;
  toggleMute: () => void;
}

const MusicControl: React.FC<MusicControlProps> = ({ isPlaying, isMuted, toggleMute }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio
    if (!audioRef.current) {
      audioRef.current = new Audio(MUSIC_URL);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;
    }

    const audio = audioRef.current;

    if (isPlaying) {
      // Attempt to play
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Auto-play prevented:", error);
        });
      }
    } else {
      audio.pause();
    }

    return () => {
      audio.pause();
    };
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  if (!isPlaying) return null;

  return (
    <button
      onClick={toggleMute}
      className="fixed top-4 right-4 z-50 p-3 bg-white/50 backdrop-blur-sm rounded-full shadow-lg hover:bg-white/80 transition-all duration-300 group"
      aria-label={isMuted ? "Unmute" : "Mute"}
    >
      {isMuted ? (
        <VolumeX className="w-6 h-6 text-pink-600 group-hover:scale-110 transition-transform" />
      ) : (
        <Volume2 className="w-6 h-6 text-pink-600 group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
};

export default MusicControl;