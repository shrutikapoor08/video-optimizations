import { useEffect, useRef } from "react";
import type { Movie } from "@/types";

const TMDB_IMAGES_ASSET_URL = "https://image.tmdb.org/t/p/w500/";

interface MoviePlayerProps {
    movie: Movie;
}

// ac-none removes the audio stream from the video
const VIDEO_ASSET_URL = "https://ik.imagekit.io/v4vma3gde/tears_of_steel_1080p.mov?tr=ar-9_16:ac-none";

const MoviePlayer = ({ movie }: MoviePlayerProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !video.src) {
                    video.src = VIDEO_ASSET_URL;
                    observer.disconnect();
                }
            },
            { threshold: 0.25 }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-black text-white relative">
            <video
                ref={videoRef}
                height={250}
                poster={TMDB_IMAGES_ASSET_URL + movie.poster_path}
                preload="none"
                aria-label="Play movie"
                className="w-full lg:h-dvh sm:h-[250px]"
                controls
            />
        </div>
    );
};


export default MoviePlayer;
