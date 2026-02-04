
import { zodResolver } from "@hookform/resolvers/zod";
import {  useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import z from "zod";

type formValues =
{
   title: string;
  duration: number;
  category: "Hành Động" | "Viễn Tưởng" | "Hoạt Hình";
}

const validate = z.object({
  title: z.string().min(3, { message: "Ít nhất 3 ký tự" }),
  duration: z.number().min(0, { message: "Giá trị tối thiểu là 0" }),
  category: z.enum(["Hành Động", "Viễn Tưởng", "Hoạt Hình"], { message: "Vui lòng chọn một danh mục hợp lệ" }),
});

function EditPage() {
 const {id} = useParams();
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<formValues>({ resolver: zodResolver(validate) });
  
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
      await fetch(`http://localhost:3000/movies/${id}`,{
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      alert("Cập nhật thành công");
      nav("/list");
    }catch (error) {
      console.error("Error updating movie:", error);
    }
  };
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Cập nhật phim</h1>

      <form className="space-y-6" onSubmit={handleSubmit(onsubmit)}>
        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Title
          </label>
          <input
          {...register("title")}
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
          {...register("duration", { valueAsNumber: true })}
            type="number"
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
          {...register("category")}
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

export default EditPage;
