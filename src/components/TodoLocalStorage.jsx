const todokey = "reactTodo";

export const getLocalStorageTodo = () => {
    try {
            const savedTodo = localStorage.getItem(todokey);
            return savedTodo ? JSON.parse(savedTodo) : [];
        } catch (e) {
            console.error('Failed to parse todos from localStorage:', e);
            return [];
        }
}
export const setLocalStorageTodo = (task) => {
    return localStorage.setItem(todokey, JSON.stringify(task));
}