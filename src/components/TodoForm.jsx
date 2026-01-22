import { useState } from "react";

const TodoForm = ({ onAddTodo }) => {
    const [inputValue, setInputValue] = useState({
        id: "",
        content: "",  // Key fix: starts as empty string
        checked: false
    });

    const handleInputChange = (value) => {
        setInputValue({ id: value, content: value, checked: false });
    };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        if (!inputValue.content.trim()) return; // Prevent empty submits
        
        onAddTodo(inputValue);
        setInputValue({ id: "", content: "", checked: false }); // Reset
    };
    
    return (
        <section>
            <form onSubmit={handleFormSubmit} className='flex items-center'>
                <input
                    type="text"
                    autoComplete='off'
                    value={inputValue.content} // Now always defined
                    onChange={(event) => handleInputChange(event.target.value)}
                    className='bg-white px-5 py-2.5 rounded-l-xl text-black'
                    placeholder="Enter a task..."
                />
                <button type='submit' className='bg-blue-500 text-white font-bold text-lg rounded-r-xl px-5 py-2'>
                    Add Task
                </button>
            </form>
        </section>
    );
};

export default TodoForm;
