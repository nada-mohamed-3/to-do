import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask } from "../Features/TaskSlice";

export default function EditTask({ task }) {

  const [isEdit, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);
  const dispatch = useDispatch("");

  const handleEdit = () =>{
    dispatch(editTask({id:task.id, title, description, status}))
    setIsEditing(false)
  }


  return (
    <div>
      {isEdit ? (
        <div className="absolute bg-white p-6 border rounded-md shadow-lg z-10">
          <h2 className="text-2xl font-semibold mb-3 text-indigo-500">
            Edit Task
          </h2>
          <div className="mb-4">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task Title"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="mb-4">
            <textarea
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task Description"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >

            </textarea>
          </div>

          <div className="mb-4">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex justify-between">
          <button
            type="submit"
            className=" bg-indigo-600 text-white py-2 px-2 rounded-md hover:bg-indigo-700"
            onClick={handleEdit}
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="bg-gray-300 py-2 px-2 rounded-md">
            Cancel
            </button>
          </div>
        </div>
      ) 
      : 
      (
        <>
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Edit
          </button>
        </>
      )}
    </div>
  );
}
