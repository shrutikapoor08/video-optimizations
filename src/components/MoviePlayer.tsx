import type { Movie } from "@/types";

const TMDB_IMAGES_ASSET_URL = "https://image.tmdb.org/t/p/w500/";

const MOVIE_ASSET_URL = "https://ik.imagekit.io/v4vma3gde/tears_of_steel_1080p.mov";

interface MoviePlayerProps {
    movie: Movie;
}

const MoviePlayer = ({ movie }: MoviePlayerProps) => {
    return (
        <div className=" bg-black text-white relative">
            <video
                height={250}
                poster={TMDB_IMAGES_ASSET_URL + movie.poster_path}
                preload="metadata"
                aria-label="Play movie"
                className="w-full lg:h-dvh sm:h-[250px]" controls>
                <source src={MOVIE_ASSET_URL} type="video/mp4" />
                Your browser does not support the video tag.
            </video>


        </div >
    );
};


export default MoviePlayer;
