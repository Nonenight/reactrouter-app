// MovieList.jsx
import axios from "axios";
import { useState } from "react";

export default function MovieList() {
    // 1. 상태변수 생성
        const [movies, setMovies] = useState(null);   // 데이터 저장
        const [loading, setLoading] = useState(true); // 데이터 요청하고 로딩상태
        const [error, setError] = useState(null);
        const [title, setTitle] = useState("Avengers"); // 영화제목 검색

        const url = `https://www.omdbapi.com/?s=${title}&apikey=8a4d07b7`;
        const getMovie = async () => {
            setLoading(true);
            try {
                const response = await axios.get(url);
                // 정상 응답받은 경우
                console.log("Data: " + response.data);
                setMovies(response.data.Search);
            } catch (error) {
                console.log("Fetch error: " + error);
            } finally {
                setLoading(false);
            }
        }
        useEffect(() => {
            getMovie();
        }, []);

    // 화면 랜더링
    if (loading) return <h2>로딩중... 잠시 기다려주세요</h2>;
    if (error) return <h2>데이터 검색 오류 발생..</h2>
    if (!movies) return null;

    return (
        <div>
            <h1>User List</h1>
            {movies.map((m, index) => (
                <p key={index}>
                    <img src={m.Poster} alt="movie poster"/>
                    <span>{m.Title}</span>
                    <span>{m.Year}</span>
                </p>                
            ))}
        </div>
    )
}