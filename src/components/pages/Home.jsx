import React, { useEffect, useState } from "react";
import MovieCard from "../MovieCard";
import Row from "../Row";
import Banner from "../Banner";

const API_KEY = "c76bad2263fc16cba9d6e7783c91c00b"
const BASE_URL = "https://api.themoviedb.org/3"

const genres = [
    { id: "", name: "Todos" },
    { id: 27, name: "Terror" },
    { id: 35, name: "Comédia" },
    { id: 28, name: "Ação" },
    { id: 10749, name: "Romance" },
    { id: 16, name: "Animação" },
]

const Home = () => {
    const [popular, setPopular] = useState([])
    const [topRated, setTopRated] = useState([])
    const [upcoming, setUpcoming] = useState([])
    const [searchTerm, setSearchTerm] = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [myList, setMyList] = useState(JSON.parse(localStorage.getItem("myList")) || [])
    const [genre, setGenre] = useState("")

    useEffect(() => {
        fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR`)
        .then((res) => res.json())
        .then((data) => setPopular(data.results))

        fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=pt-BR`)
        .then((res) => res.json())
        .then((data) => setTopRated(data.results))

        fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=pt-BR`)
        .then((res) => res.json())
        .then((data) => setUpcoming(data.results))
    }, [])


    const handleSearch = async (e) =>{
        e.preventDefault();

        let url = "";

        if(genre && !searchTerm){
            url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&language=pt-BR&with_genres=${genre}`
        } else if (searchTerm && genre){
            url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${searchTerm}&with_genres=${genre}`
        } else if (searchTerm){
            url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${searchTerm}`
        }

        if(!url)return;

        const res = await fetch(url);
        const data = await res.json();

        if(data && data.results){
            setSearchResults(data.results);
        }else{
            setSearchResults([]);
            console.error("Erro na buscar:", data)
        }
    };

     const hadleBackToHome = () => {
        setSearchResults([])
        setSearchTerm("")
        setGenre("")
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    const toggleList = (movie) => {
        let updatedList = [...myList];
        const exists = updatedList.some((item) => item.id === movie.id)

        if(exists){
            updatedList = updatedList.filter((item) => item.id !== movie.id)
        }else{
            updatedList.push(movie)
        }

        setMyList(updatedList);
        localStorage.setItem("myList", JSON.stringify(updatedList));
    };

    return(
        <div className="home">
            <form onSubmit={handleSearch} className="search-bar">
                <input 
                type="text"
                placeholder="Buscar Filmes..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                    {genres.map((g) => (
                        <option key={g.id} value={g.id}>
                            {g.name}
                        </option>
                    ))}
                </select>
                <button type="submit">
                    Buscar
                </button>
            </form>
            {searchResults.length > 0 ? (
                <div className="search-results">
                    <h2>Resultados da Buscar</h2>
                    <div className="movies-card">
                        {searchResults.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} onToggleList={() => toggleList(movie)}
                            inList={myList.some((item) => item.id === movie.id)}/>
                        ))}
                    </div>
                    <button className="back-to-top" onClick={hadleBackToHome}>
                        Voltar ao inicio
                    </button>
                </div>
            ):(
                <>
                <Banner />
                <Row title="Filmes Populares" movies={popular} onToggleList={toggleList} myList={myList}/>
                <Row title="Mais bem avaliados" movies={topRated} onToggleList={toggleList} myList={myList}/>
                <Row title="Em breve" movies={upcoming} onToggleList={toggleList} myList={myList}/>
                </>
            )}
        </div>
    )
}


export default Home;
