import { useEffect, useState } from "react";
import { Plus, Edit2, Trash2, Check, X, Loader } from "lucide-react";

// TodoApp.jsx
// 로컬저장소에 대한 CRUD 기능을 구현하는 함수(DAO 함수)
const useLocalStorage = () => {
    // 상태변수 정의
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);

    // 컴포넌트 마운트 시점(최조 생성 시점)에 로컬저장소에서 데이터 가져오기
    useEffect(() => {
        const loadTodos = () => {
            //localStorage.clear();
            const saved = localStorage.getItem('todos');
            if (saved) {
                setTodos(JSON.parse(saved));    // JSON 구문을 파싱해서 객체배열로 생성
            }
            setLoading(false);
        };
        // localTodos 함수 호출
        setTimeout(loadTodos, 500); // 0.5초 후에 함수 호출
    }, []);

    // 할일 한개를 저장소에 저장하는 함수
    const addTodo = (title) => {
        const newTodo = {
            id: Date.now().toString(),
            title,
            completed: false,
            createdAt: new Date().toISOString()
        };
        saveTodos([...todos, newTodo]);
    }
    const saveTodos = (newTodos) => {
        // 메모리에 존재하는 객체배열을 JSON 구문으로 변환하고 로컬저장소에 저장
        localStorage.setItem('todos', JSON,stringify(newTodos));
    }
    // 할일을 변경하는 함수
    const updateTodo = (updatedTodo) => {
        const updated = todos.map(todo => {
            todo.id === id ? {...todo, ...updates } : todo
        });
        saveTodos(updated);
    }
    // 할일을 삭제하는 함수
    const deleteTodo = (id) => {
        saveTodos(todos.filter(todo => todo.id !== id));
    };

    // TodoApp 컴포넌트가 사용하도록 공개
    return { todos, loading, addTodo, updateTodo, deleteTodo };
}

export default function TodoApp() {
    const { todos, loading, addTodo, updateTodo, deleteTodo } = useLocalStorage();
    // 상태변수 정의
    const [newTodoTitle, setNewTodoTitle] = useState('');   // 입력박스 입력 값을 저장
    const [editingId, setEditingId] = useState(null); // 변경할 할일 ID값
    const [editTitle, setEditTitle] = useState('');   // 변경값

    const completedCount = todos.filter(todo => todo.completed).length;
    //const completedCount = (todos == null) ? 0 :
                                todos.filter(todo => todo.completed).length;

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleAddTodo();
    }
    // 할일을 추가하는 함수
    const handleAddTodo = () => {
        // 입력박스에 입력한 할일을 읽어서 todo 객체 생성하고 로컬저장소에 저장
        if (newTodoTitle.trim()) { // 할일이 입력되어 있으면
            addTodo(newTodoTitle.trim());
            setNewTodoTitle(''); // 다음번 할일 입력을 위해서 초기화
        }
    }
    // 할일을 변경하기
    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditTitle(todo.title);
    }
    const saveEdit = (id) => {
        if (editTitle.trim()) { // 변경할 새 값을 입력했으면
            updateTodo(id, { title: editTitle.trim() });
            cancelEdit(); // 변경 상태를 벗어나기
        }
    }
    const cancelEdit = () => {
        setEditingId(null);
        setEditTitle('');
    }
    // 키를 눌렀을 때 변겨 또는 취소하기
    const handleEditKeyPress = (e, id) => {
        if (e.key === 'Enter') {
            saveEdit(id);
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    }
    // 체크박스 클릭했을 때 완료 상태 변경
    const toggleComplete = (todo) => {
        updateTodo(todo.id, { completed: !todo.completed });
    }
    return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            🔥 LocalStorage Todo App
          </h1>
          <p className="text-gray-600">
            LocalStorage와 연동된 Todo 관리 앱
          </p>
          <div className="mt-4 flex gap-4 text-sm">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
              전체: {todos.length}
            </span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
              완료: {completedCount}
            </span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              진행중: {todos.length - completedCount}
            </span>
          </div>
        </div>

        {/* 입력 폼 */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={newTodoTitle}
              onChange={(e) => setNewTodoTitle(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="새로운 할 일을 입력하세요..."
              className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition"
            />
            <button
              onClick={handleAddTodo}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition"
            >
              <Plus size={20} />
              추가
            </button>
          </div>
        </div>

        {/* Todo 리스트 */}
        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500 text-lg">
                아직 할 일이 없습니다.<br />
                새로운 할 일을 추가해보세요!
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="bg-white rounded-xl shadow-md p-4 transition hover:shadow-lg"
              >
                {editingId === todo.id ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => handleEditKeyPress(e, todo.id)}
                      className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500"
                      autoFocus
                    />
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition"
                    >
                      <Check size={20} />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 p-2 rounded-lg transition"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(todo)}
                      className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 cursor-pointer"
                    />
                    <div className="flex-1">
                      <p
                        className={`text-lg ${
                          todo.completed
                            ? 'line-through text-gray-400'
                            : 'text-gray-800'
                        }`}
                      >
                        {todo.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(todo.createdAt).toLocaleString('ko-KR')}
                      </p>
                    </div>
                    <button
                      onClick={() => startEdit(todo)}
                      className="text-blue-500 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="text-red-500 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
    </div>
    </div>
    );
}