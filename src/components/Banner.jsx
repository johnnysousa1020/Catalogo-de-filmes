import React, { useEffect, useState } from "react";
import "./Banner.css"

const API_KEY = "c76bad2263fc16cba9d6e7783c91c00b"
const BASE_URL = "https://api.themoviedb.org/3"

function Banner(){
    const [movie, setMovie] = useState(null)

    useEffect(() => {
        async function fetchMovie() {
            const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`)
            const data = await res.json();

            const randomMovie = data.results[Math.floor(Math.random() * data.results.length)]
            setMovie(randomMovie)
        }
        fetchMovie();
    }, [])

    if(!movie) return null;

    return(
        <header
        className="banner"
        style={{
            backgroundSize: "cover",
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
            backgroundPosition: "center center",
        }}
        >
            <div className="banner-content">
                <h1 className="banner-title">{movie.title}</h1>
                <p className="banner-description">{movie.overview}</p>
                <div className="banner-buttons">
                    <button className="banner-button">🡆 Assistir</button>
                    <button className="banner-button">Mais informações</button>
                </div>
            </div>
            <div className="banner-fadeBottom"/>
        </header>
    )
}

export default Banner;