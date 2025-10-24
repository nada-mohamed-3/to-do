import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import { addTask } from '../Features/TaskSlice';


export default function AddTask() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('To Do');
    const dispatch = useDispatch('');
     
    const handleSubmit = (e) =>{
        e.preventDefault();
        const newTask = {
            id: uuidv4(),
            title,
            description,
            status
        }

        dispatch(addTask(newTask))

        setTitle('');
        setDescription('');
        setStatus('To Do');
     }

    return (
    <form className='mb-6' onSubmit={handleSubmit}>
        <h2 className='text-2xl font-semibold mb-3 text-indigo-500'>Add New Task</h2>
        <div className="mb-4">
            <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder='Task Title'
                required
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' 
            />
        </div>
        <div className="mb-4">
            <textarea 
               rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder='Task Description'
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            >
            </textarea>  
        </div>
        <div className="mb-4">
        <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
        </select>
        </div>
        <button
            type='submit' 
            className='w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700'>
            Add Task
        </button>
    </form>
  )
}
