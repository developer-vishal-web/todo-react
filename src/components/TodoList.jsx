import { MdCheck, MdDeleteForever } from "react-icons/md";

const TodoList = ({ data, checked, onHandleDeleteTodo, onHandleCheckedTodo }) => {
    return (
        <li 
            className="font-semibold text-lg w-86 bg-white text-black flex items-center justify-between px-5 py-2 my-5 rounded-2xl">
            <span className={checked ? "line-through decoration-2" : ""}>{data}</span>
            <div className="button flex gap-3">
                <button onClick={() => onHandleCheckedTodo(data)} className='bg-green-500 flex items-center justify-center text-white font-bold rounded-full w-7 h-7 cursor-pointer'>
                    <MdCheck className='cursor-pointer ' />
                </button>
                <button onClick={() => onHandleDeleteTodo(data)} className='bg-red-700 flex items-center justify-center text-white font-bold rounded-full w-7 h-7 cursor-pointer'>
                    <MdDeleteForever className='cursor-pointer ' />
                </button>
            </div>
        </li>
    )
}

export default TodoList
