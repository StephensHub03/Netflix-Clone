import React,{useContext} from "react"
import { Link } from "react-router-dom"
import { WatchListContext } from "../context/WatchListContext"

function Navbar (){
    const {watchlist} = useContext(WatchListContext)
    return(
        <div className="bg-gray-900 p-4 text-white flex justify-between fixed w-full top-0 z-10">
            <Link to="/" className="text-xl font-bold">Movie App</Link>
            <Link to="watchlist" className="text-xl">Watchlist({watchlist.length})</Link>
        </div>
    )
}
export default Navbar