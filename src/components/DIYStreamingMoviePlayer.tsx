import React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import StreamingMoviePlayer from './StreamingMoviePlayer';
import MoviePlayer from './MoviePlayer';
import type { Movie } from '@/types';

interface MovieDetailProps {
    movie?: Movie | null;
}

const MovieDetail: React.FC<MovieDetailProps> = ({ movie }) => {
    if (!movie) {
        return (
            <div className="max-w-6xl mx-auto px-6 md:px-24 min-h-screen bg-background text-foreground">
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-10">
                    <h1 className="text-2xl font-bold text-foreground mb-4">Movie not found</h1>
                    <p className="text-lg text-muted-foreground mb-8 max-w-md">
                        The movie you're looking for doesn't exist or has been removed.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 bg-white/10 text-foreground border border-border rounded-lg px-5 py-3 text-sm font-medium cursor-pointer transition-all duration-200 no-underline hover:bg-white/20 hover:-translate-x-1 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full mx-auto px-6 md:px-24 h-full bg-background text-foreground">
            <StreamingMoviePlayer movie={movie} />
        </div>
    );
};

export default MovieDetail;
