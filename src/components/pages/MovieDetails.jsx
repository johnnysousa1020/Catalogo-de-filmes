import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MovieDetails.css"
import { getMovieProviders } from "../services/tmdb";

const API_KEY = "c76bad2263fc16cba9d6e7783c91c00b"
const BASE_URL = "https://api.themoviedb.org/3"
const IMG_URL = "https://image.tmdb.org/t/p/w500"

function MovieDatails(){
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [inList, setlnList] = useState(false);
    const [providers, setProviders] = useState([]);


    useEffect(() => {
        const fetchMovie = async () => {
            try{
                const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`)
                const data = await res.json();
                setMovie(data)

                const savedList = JSON.parse(localStorage.getItem("myList")) || [];
                setlnList(savedList.some((item) => item.id === data.id))


                 const providerData = await getMovieProviders(id);
                 setProviders(providerData.flatrate || []);
            } catch (error){
                console.error("Erro ao carregar detalhes", error);
            }
            
        };

        fetchMovie()
    }, [id])

    const handleAddToList = () => {
        const savedList = JSON.parse(localStorage.getItem("myList")) || []

        if(inList){
            const updatedList = savedList.filter((item) => item.id !== movie.id)
            localStorage.setItem("myList", JSON.stringify(updatedList));
            setlnList(false)
        }else{
            savedList.push(movie);
            localStorage.setItem("myList", JSON.stringify(savedList))
            setlnList(true)
        }
    }


    if(!movie) return <p>Carregando...</p>;

    return(
        <div className="moviess-detailsss">
            <div className="movie-banner" style={{ backgroundImage: `url(${IMG_URL}${movie.backdrop_path || movie.poster_path})`, }}>
                <div className="banner-overlay"/>
                <div className="banner-contentes">
                    <div className="buttons">
                        <button className="back-button" onClick={() => navigate(-1)}>Voltar</button>
                        <button className="list-button" onClick={handleAddToList}>{inList ? "Remover da Lista" : "+ Minha Lista"}</button>
                        <button className="mylist-button" onClick={() => navigate("/my-list")}>Ver minha lista</button>
                    </div>
                    <h1>{movie.title}</h1>
                    <p className="overview"> {movie.overview || "Sem descrição disponivel"}</p>
                    <p><strong>Data de Lançamento:</strong> {movie.release_date}</p>
                    <p><strong>Nota:</strong> {movie.vote_average}/10</p>
                    {providers.length > 0 ? (
                        <div className="providers">
                            <h3>Disponivel em:</h3>
                            <ul>
                                {providers.map((prov) => (
                                    <li key={prov.provider_id}>
                                        <img src={`https://image.tmdb.org/t/p/w92${prov.logo_path}`} alt={prov.provider_name} />
                                        {prov.provider_name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <p>Não disponivel em streaming no Brasil.</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MovieDatails;
