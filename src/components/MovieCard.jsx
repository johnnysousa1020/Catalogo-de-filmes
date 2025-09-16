import React, { useState, useEffect } from "react";
import { getMovieTrailer } from "./services/tmdb";
import { useNavigate } from "react-router-dom";

const IMG_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }){
    const [openTrailer, setOpenTrailer] = useState(false)
    const [trailerKey, setTrailerKey] = useState(null)
    const navigate = useNavigate()
    const [inList, setlnList] = useState(false)

    const hadleOpenTrailer = async () => {
        const key = await getMovieTrailer(movie.id)

        setTrailerKey(key)
        setOpenTrailer(true)
    } 

    const hadleOpenlnfo = () => {
        navigate(`/movie/${movie.id}`)
    }

    useEffect(() => {
        const savedList = JSON.parse(localStorage.getItem("myList")) || [];
        setlnList(savedList.some((item) => item.id === movie.id))
    }, [movie.id])


    const handleToggleList = () => {
        const savedList = JSON.parse(localStorage.getItem("myList")) || [];

        if(inList){
            const updatedList = savedList.filter((item) => item.id !== movie.id)
            localStorage.setItem("myList", JSON.stringify(updatedList));
            setlnList(false)
        }else{
            savedList.push(movie);
            localStorage.setItem("myList", JSON.stringify(savedList));
            setlnList(true)
        }
    }

    return(
        <>
        <div className="movie-card">
            <img className="movie-poster" src={`${IMG_URL}${movie.poster_path}`} alt={movie.title} />
            <h3>{movie.title}</h3>
            <div className="movies-buttons">
                <button onClick={hadleOpenTrailer}>Trailer</button>
                <button onClick={hadleOpenlnfo}>Info</button>
            </div>
                <div className="btns-bottom">
                <button onClick={handleToggleList}>{inList ? "X Remover" : "+ Minha Lista"}</button>
                </div>
        </div>
        {/* Modal Trailer */}
        {openTrailer && trailerKey && (
            <div className="modal-overlay" onClick={() => setOpenTrailer(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                    <iframe
                    width="100%" 
                    height="400"
                    src={`https://www.youtube.com/embed/${trailerKey}`} 
                    title="Trailer"
                    allow="accelerometer; autoplay; clipboard-write;
                    encrypted-media; gyroscope; picture-in-picture"
                    frameborder="0"
                    allowFullScreen
                    ></iframe>
                </div>
            </div>
        )}


        </>
    )
}

export default MovieCard;

