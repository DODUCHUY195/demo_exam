
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";

type formValues ={
  title: string;
  duration: number;
  category: "Hành Động" | "Viễn Tưởng" | "Hoạt Hình";
}

const validate = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 characters" }),
  duration: z.number().min(1, { message: "Duration must be at least 1 minute" }),
  category: z.enum(["Hành Động", "Viễn Tưởng", "Hoạt Hình"], { message: "Category must be one of the predefined options" }),
});

function AddPage() {
 
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formValues>({ resolver: zodResolver(validate) });
  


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
      nav("/list");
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
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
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
          {errors.duration && (
            <p className="text-red-500 text-sm mt-1">{errors.duration.message}</p>
          )}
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
            <option value="Hành Động">Hành Động</option>
            <option value="Viễn Tưởng">Viễn Tưởng</option>
            <option value="Hoạt Hình">Hoạt Hình</option>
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
