import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "./ui/button";
import song from "@/assets/song.mp3";
import song1 from "@/components/song1.mp3";

const BackgroundMusic = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState<string[]>([song1, song]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
    }
  }, []);

  useEffect(() => {
    // discover optional song2 (first match)
    const matches = import.meta.glob(["/src/assets/song2.*", "/src/components/song2.*"], { eager: true, as: "url" }) as Record<string, string>;
    const urls = Object.values(matches);
    if (urls.length > 0) {
      setPlaylist([song1, song, urls[0]]);
    } else {
      setPlaylist([song1, song]);
    }
    setIndex(0);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // update src when index changes
    audio.src = playlist[index];
    if (isPlaying) {
      // play the new track
      audio.play().catch(() => {});
    }

    const handleEnded = () => {
      setIndex((prev) => (prev + 1) % playlist.length);
    };
    audio.addEventListener("ended", handleEnded);
    return () => audio.removeEventListener("ended", handleEnded);
  }, [index, playlist, isPlaying]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (!isPlaying) {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} preload="auto" src={playlist[index] ?? ""}>
        <source src={playlist[index] ?? ""} type="audio/mpeg" />
      </audio>
      <Button
        variant="outline"
        size="icon"
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-primary/80 backdrop-blur-sm border-accent/30 hover:bg-primary shadow-lg"
      >
        {isPlaying ? (
          <Volume2 className="h-5 w-5 text-primary-foreground" />
        ) : (
          <VolumeX className="h-5 w-5 text-primary-foreground" />
        )}
      </Button>
    </>
  );
};

export default BackgroundMusic;
