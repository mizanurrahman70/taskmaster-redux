import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addTask } from "../../redux/featured/taskSlice";
import { useNavigate } from "react-router-dom";

const Form = () => {
  const { register, handleSubmit } = useForm();
  const navigate=useNavigate()
const Dispatch =useDispatch()
  const onSubmit = (data) => {
    Dispatch(addTask(data))
    navigate('/')

    console.log(data);
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>

        {/* Title */}
        <div className="flex flex-col">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            className="border p-2 rounded"
            {...register("title", { required: true })}
            placeholder="Enter title"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            className="border p-2 rounded"
            {...register("description")}
            placeholder="Write description..."
          ></textarea>
        </div>

        {/* Dateline */}
        <div className="flex flex-col">
          <label htmlFor="dateline">Dateline</label>
          <input
            id="dateline"
            type="date"
            className="border p-2 rounded"
            {...register("dateline")}
          />
        </div>

        {/* Assign To (Select) */}
        <div className="flex flex-col">
          <label htmlFor="assignTo">Assign To</label>
          <select
            id="assignTo"
            className="border p-2 rounded"
            {...register("assignTo")}
          >
            <option value="">Select user</option>
            <option value="mizan">Mizan</option>
            <option value="rakib">Rakib</option>
            <option value="sabbir">Sabbir</option>
          </select>
        </div>

        {/* Priority (Select with default selected) */}
        <div className="flex flex-col">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            className="border p-2 rounded"
            defaultValue="medium"
            {...register("priority")}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Submit */}
        <input
          type="submit"
          value="Submit"
          className="bg-blue-600 text-white p-2 rounded cursor-pointer"
        />
      </form>
    </div>
  );
};

export default Form;
