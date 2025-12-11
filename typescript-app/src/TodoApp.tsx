import { useState } from "react"

interface Todo {
    id: number;
    text: string;
    completed: boolean;
}
// TodoApp.tsx
export function TodoApp() {
    // 상태변수 정의
    const [todos, setTodos] = useState<Todo[]>([]);
    const [inputValue, setInputValue] = useState<string>("");
    // 이벤트 핸들러 입렵값 지정
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    }
    const handleAddTodo = () => {
        if (inputValue.trim() == "") return;

        const newTodo: Todo = {
            id: Date.now(),
            text: inputValue,
            completed: false
        };
        setTodos([...todos, newTodo]);
        setInputValue("");
    }
    const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
        if (e.key === 'Enter') handleAddTodo();
    }
    const deleteTodo = (id: number): void => {
        setTodos(todos.filter(todo => todo.id !== id));
    }
    const toggleTodo = (id: number): void => {
        setTodos(todos.map(todo =>
            todo.id === id ? {...todo, completed: !todo.completed} : todo
        ));
    }
    return (
        <div>
            <h1>Typescript TODO App</h1>
            <input type="text" placeholder="할 일을 입력하세요..." 
                onChange={handleInput}
                value={inputValue}
                onKeyDown={handleKeyDown}/>
            <button onClick={handleAddTodo}>추가</button>
            <hr/>
            <div>
                {todos.length === 0 ? (
                    <p>할 일이 없습니다. 새로운 할 일을 추가하세요.</p>
                ) : (
                    <ul>
                    {todos.map((todo) => (
                        <li key={todo.id}>
                            <input type="checkbox"
                                onChange={()=>toggleTodo(todo.id)}/>
                            <span>{todo.text}</span>
                            <button onClick={()=>deleteTodo(todo.id)}>삭제</button>
                        </li>
                    ))}
                    </ul>
                )}
            </div>
        </div>
    )
}