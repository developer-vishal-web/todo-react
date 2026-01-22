import { useState, useEffect } from 'react';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoDate from './TodoDate';
import { setLocalStorageTodo, getLocalStorageTodo } from './TodoLocalStorage';

const Todo = () => {
    const [task, setTask] = useState(() => getLocalStorageTodo());

    // Persist changes to localStorage
    useEffect(() => {
        setLocalStorageTodo(task);
    }, [task]);

    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;
        if (!content) return;
        const ifTodoContentMatch = task.find((currentTask) => currentTask.content === content);
        if (ifTodoContentMatch) return;
        setTask((prevTask) => [...prevTask, { id, content, checked: false }]);
    };

    const handleDeleteTodo = (value) => {
        const updatedTask = task.filter((currentTask) => currentTask.content !== value);
        setTask(updatedTask);
    };

    const handleCheckedTodo = (content) => {
        const updatedTask = task.map((currentTask) => {
            if (currentTask.content === content) {
                return { ...currentTask, checked: !currentTask.checked };
            }
            return currentTask;
        });
        setTask(updatedTask);
    };

    const handleButtonClear = () => {
        setTask([]);
    };

    return (
        <section className='flex justify-center items-center flex-col gap-5 bg-gray-900 min-h-screen text-white'>
            <header className='flex items-center justify-center flex-col gap-2'>
                <h1 className='font-bold text-4xl'>Todo List</h1>
                <TodoDate />
            </header>
            <TodoForm onAddTodo={handleFormSubmit} />
            <section>
                <ul>
                    {task.map((currentTask) => (
                        <TodoList 
                            key={currentTask.id} 
                            data={currentTask.content} 
                            checked={currentTask.checked}
                            onHandleDeleteTodo={handleDeleteTodo} 
                            onHandleCheckedTodo={handleCheckedTodo}
                        />
                    ))}
                </ul>
            </section>
            <section>
                <button onClick={handleButtonClear} className='bg-red-500 py-2 px-3'>Clear All</button>
            </section>
        </section>
    );
};

export default Todo;
