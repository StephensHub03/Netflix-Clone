import { useEffect, useState } from "react"
import Moviecard from "../components/Moviecard"

function Home (){
    
    const [movies,setMovies] = useState ([])
    const [page,setPage] = useState(1)
    const [search,setSearch] = useState("")

    useEffect(() =>{

       let url = `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=80cab7c808373802c510381bcaa55549`

      if (search){
      url = `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=80cab7c808373802c510381bcaa55549`
      }


        fetch(url)
        .then((response) => response.json())
        .then((data) => setMovies(data.results))
    },[page,search]);
    return(
        
        <div className="p-4 pt-16">
            <input 
            type="text"
             placeholder="Search movies..." 
            className="p-2 w-3/4 md:1/2 border rounded border-gray-700 bg-gray-900 bg-opacity-60
             backdrop-blur-md text-white fixed top-16 left-1/2 transform -translate-x-1/2 z-10"
             onChange={(e) =>setSearch(e.target.value)}
             />
            <div className="movie-container grid grid-col-1 md:grid-col-3 lg:grid-cols-4 gap-4 mt-16">

               {movies.map(movie =>{
                return(
                    <Moviecard key={movie.id} movie={movie}/>
                )
               })} 
            
            </div>
            <div className="pagination-container flex justify-between mt-5">
                <button 
                disabled={page == 1}
                className="p-2 bg-gray-700 text-white rounded-md" onClick={() => {
                    setPage((prev) => prev -1)
                }}>PREV</button>
                <button className="p-2 bg-gray-700 text-white rounded-md"
                onClick={() =>{
                    setPage((prev) => prev + 1)
                }}>NEXT</button>
            </div>
        </div>
    
    )
}
export default Home