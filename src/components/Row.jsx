import React, { useRef } from "react";
import MovieCard from "./MovieCard";

const Row = ({ title, movies }) => {
    const rowRef = useRef(null)

    const scroll = (direction) => {
        if(rowRef.current){
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollAmount = 
            direction === "left"
            ? scrollLeft - clientWidth
            : scrollLeft + clientWidth;

            rowRef.current.scrollTo({ left: scrollAmount, behavior: "smooth",});
        }
    };

    return(
        <div className="row-container">
            <div className="row-header">
            <h2>{title}</h2>
            </div>
            <div className="row-wrapper">
                <button className="row-btn left" onClick={() => scroll("left")}>
                    🡄
                </button>
                <div className="movie-row" ref={rowRef}>
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie}/>
                    ))}
                </div>
                <button className="row-btn right" onClick={() => scroll("right")}>
                    🡆
                </button>
            </div>
        </div>
    );
};

export default Row;