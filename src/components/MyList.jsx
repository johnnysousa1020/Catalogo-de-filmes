import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyList.css"

const IMG_URL = "https://image.tmdb.org/t/p/w500";

function MyList(){
    const [myList, setMyList] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const savedList =
        JSON.parse(localStorage.getItem("myList")) || []
        setMyList(savedList)
    }, [])

    const handleRemove = (id) => {
        const updatedList = myList.filter((movie) => movie.id !== id)
        setMyList(updatedList)
        localStorage.setItem("myList", JSON.stringify(updatedList))
    };

    if(myList.length === 0){
        return(
            <div className="my-list-empty">
                <h2>Sua lista está vazia</h2>
                <button onClick={() => navigate("/")}>Voltar ao inicio</button>
            </div>
        )
    }

    return(
        <div className="my-list">
            <button className="back-home" onClick={() => navigate("/")}>Voltar ao inicio</button>
            <h1>Minha Lista</h1>
            <div className="my-list-grid">
                {myList.map((movie) => (
                    <div key={movie.id} className="my-list-card">
                        <img src={`${IMG_URL}${movie.poster_path}`} alt={movie.title} onClick={() => navigate(`/movie/${movie.id}`)}/>
                        <h3>{movie.title}</h3>
                        <button onClick={() => handleRemove(movie.id)}>X Remover</button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyList;