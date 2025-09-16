import { useState } from "react";
import SearchBar from "./SearchBar";

const API_KEY = "c76bad2263fc16cba9d6e7783c91c00b"
const BASE_URL = "https://api.themoviedb.org/3"

function SearchPage(){
    const [results, setResults] = useState([])

    const handleSearch = async (query) => {
        const res = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${query}`
        )
        const data = await res.json()
        setResults(data.results)
    }

    return(
        <div>
            <SearchBar onSearch={handleSearch}/>
            <div className="results-grid">
                {results.map((movie) => (
                    <div key={movie.id} className="movie-card">
                        <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
                        <h3>{movie.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SearchPage;