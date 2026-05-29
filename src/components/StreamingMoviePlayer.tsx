import type { Movie } from "@/types";

import { IKVideoPlayer } from '@imagekit/video-player/react';
import '@imagekit/video-player/styles.css';

interface MoviePlayerProps {
    movie: Movie;
}

const MoviePlayer = ({ movie }: MoviePlayerProps) => {
    const ikOptions = {
        imagekitId: 'v4vma3gde',
        abs: {
            protocol: 'hls',
            sr: [360, 480, 720, 1080]
        }
    };
    const source = {
        src: 'https://ik.imagekit.io/v4vma3gde/tears_of_steel_1080p.mov'
    };

    return (
        <div className="flex justify-center items-center bg-black text-white relative">
            <IKVideoPlayer
                ikOptions={ikOptions}
                source={source}
                className="w-screen h-screen"
            />
        </div>
    );
};


export default MoviePlayer;
