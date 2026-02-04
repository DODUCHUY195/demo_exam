import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";

type formValues ={
  title: string;
  poster: string;
  duration: number;
  category: string;
}
function AddPage() {
  const {id} = useParams();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<formValues>({});
  


  useEffect(()=>{
    const getDetail = async()=>{
      try{
        const response = await fetch(`http://localhost:3000/movies/${id}`);
        const data = await response.json();
        reset(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
  };
      getDetail();
  }, [reset,id]);

  const onsubmit = async(data: formValues) =>{
    try{
      await fetch("http://localhost:3000/movies",{
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      alert("Thêm mới thành công");
    }catch (error) {
      console.error("Error adding movie:", error);
    }
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <form className="space-y-6" onSubmit={handleSubmit(onsubmit)}>
        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Title
          </label>
          <input
          {...register("title", { required: true })}
            type="text"
            id="title"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>


        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Duration
          </label>
          <input
          {...register("duration", { required: true })}
            type="text"
            id="duration"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Select */}
        <div>
          <label htmlFor="selectOption" className="block font-medium mb-1">
            Category
          </label>
          <select
          {...register("category", { required: true })}
            id="category"
            className="w-full border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
          </select>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddPage;
