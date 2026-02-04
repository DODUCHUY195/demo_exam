import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type movies = {
  id: number;
  title: string;
  poster: string;
  duration: number;
  category: string;
}
function ListPage() {
  const [movies,setMovies]=useState<movies[]>([]);
  const nav = useNavigate();
  useEffect(()=>{
    const fetchAllMovies=async()=>{
    try{
      fetch("http://localhost:3000/movies")
        .then(res => res.json())
        .then(data => setMovies(data));
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  }
  fetchAllMovies();
  },[])
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                title
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                poster
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                category
              </th>
               <th className="px-4 py-2 border border-gray-300 text-left">
                duration
              </th>
               <th className="px-4 py-2 border border-gray-300 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
             {...movies.map(movieItem=>(
            <tr key={movieItem.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border border-gray-300">{movieItem.id}</td>
              <td className="px-4 py-2 border border-gray-300">{movieItem.title}</td>
              <td className="px-4 py-2 border border-gray-300">
                    <img src={movieItem.poster} alt={movieItem.title} className="w-16 h-16 object-cover" />
              </td>
              <td className="px-4 py-2 border border-gray-300">{movieItem.category}</td>
              <td className="px-4 py-2 border border-gray-300">{movieItem.duration}</td>
              <td>
                <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                  <Link to={`/edit/${movieItem.id}`}>Edit</Link>
                </button>
                <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 ml-2"
                
                onClick={
                  async()=>{
                    try {
                      await fetch(`http://localhost:3000/movies/${movieItem.id}`, {
                        method: 'DELETE',
                      });
                      setMovies(movies.filter(m=>m.id!==movieItem.id));
                      nav("/");
                    }catch (error) {
                      console.error("Error deleting movie:", error);
                  }}
                }
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
          }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
