import axios from "axios";

const Apy_KEY = "c76bad2263fc16cba9d6e7783c91c00b"
const BASE_URL = "https://api.themoviedb.org/3"

export async function getMovieTrailer(movield) {
    const response = await fetch(
        `${BASE_URL}/movie/${movield}/videos?api_key=${Apy_KEY}&language=pt-BR`
    )
    const data = await response.json();

    const trailer = data.results.find(video => video.type === "Trailer" && video.site === "YouTube")

    return trailer ? trailer.key : null
}

export const getPopularMovies = async () => {
    const response = await axios.get(`${BASE_URL}/movie/popular`,
        {
            params: {
                api_key: Apy_KEY,
                language: "pt-BR"
            },
        })
        return response.data.results;
}

export async function getMovieProviders(movieid) {
    const response = await fetch(
        `${BASE_URL}/movie/${movieid}/watch/providers?api_key=${Apy_KEY}&language=pt-BR`
    )
    const data = await response.json()
    return data.results.BR || {};
}

export const getMovieDetails = async (id) => {
    const response = await axios.get(`${BASE_URL}/movie/${id}`, {
        params: {
            api_key: Apy_KEY,
            language: "pt-BR",
            append_to_response: "videos"
        },
    })
    return response.data
}