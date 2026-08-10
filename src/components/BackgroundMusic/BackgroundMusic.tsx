import { useEffect, useRef } from "react";
interface BackgroundMusicProps {
  src: string;
  volume?: number;
  loop?: boolean;
}
const BackgroundMusic = ({
  src,
  volume = 0.35,
  loop = true,
}: BackgroundMusicProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return <audio src={src} loop={loop} ref={audioRef} autoPlay />;
};

export default BackgroundMusic;
