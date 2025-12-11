// FirestoreTodoApp.jsx
import { useEffect, useState } from "react";
import { db } from "./firebase-config";
import { collection, query, orderBy, serverTimestamp, updateDoc,
            getDocs, addDoc, doc,
            deleteDoc,
            onSnapshot
 } from "firebase/firestore";
function FirestoreTodoApp() {
    // 상태변수 선언
    const [todos, setTodos] = useState([]);
    const [newTodoTitle, setNewTodoTitle] = useState('');
    const [loading, setLoading] = useState(true);

    // 파이어스토어의 컬럭션 참조 가져오기
    const collectionRef = collection(db, 'my-todos'); // 없으면 새로 생성 

    // 1. 실시간리스너를 활용 : 데이터의 변화를 감지하고 다시 가져오기
    useEffect(() => {
        const q = query(collectionRef, orderBy('createdAt', 'desc'));
        // 실시간리스너 설정
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const todosData = snapshot.docs.map(doc => (
                    { // 하나의 todo 객체 생성
                        id: doc.id,
                        ...doc.data()
                    }
                ));
            setTodos(todosData);
            setLoading(false);
        });
        // 컴포넌트 언마운트 시 리스너 해제(반드시 해야 됨)
        return () => unsubscribe();
    }, []);
    // 1. 파이어스토어에서 데이터 가져오기(실시간리스너 미사용) : 한번만 가져옴
    /*
    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const q = query(collectionRef, orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q); // 모든 문서 가져오기 
                const todosData = querySnapshot.docs.map(doc => (
                    { // 하나의 todo 객체 생성
                        id: doc.id,
                        ...doc.data()
                    }
                ));
                setTodos(todosData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data: ', error);
                setLoading(false);
            }
        }; // fetchTodos 정의

        // 호출
        fetchTodos();

    }, []); // [] : 컴포넌트 마운트 시점에 한번 실행
    */
    // 2. 데이터 추가하기(create)
    const addTodo = async () => {
        if (newTodoTitle.trim() === '') return;
        try {
            await addDoc(collectionRef, {  // 하나의 객체(문서) 생성해서 컬렉션에 추가하기 
                title: newTodoTitle,
                completed: false,
                createdAt: serverTimestamp() // 파이어베이스 타임스탬프 값
            });
            setNewTodoTitle('');
        } catch (error) {
                console.error('할 일 추가 중에 오류 발생: ', error);
        }
    }
    // 3. 데이터 수정하기
    const updateTodo = async (id, updates) => {
        const todoDoc = doc(db, 'my-todos', id); // my-todos에서 하나의 문서 가져오기
        try {
            await updateDoc(todoDoc, updates);
        } catch (error) {
                console.error('할 일 변경 중에 오류 발생: ', error);
        }
    }
    // 완료상태 토글
    const toggleTodo = async (todo) => {
        await updateTodo(todo.id, { completed: !todo.completed });
    }
    // 4. 데이터 삭제하기
    const deleteTodo = async (id) => {
        const todoDoc = doc(db, 'my-todos', id);
        try {
            await deleteDoc(todoDoc);
        } catch (error) {
            console.error('할 일 삭제 중에 오류 발생: ', error);
        }
    }

    if (loading) {
        return <h4>Data Loading...</h4>
    }
    return (
        <div>
            <h1>Firestore Todo App</h1>
            <input type="text" value={newTodoTitle}
                onChange={(e)=>setNewTodoTitle(e.target.value)}
                placeholder="할 일을 입력하세요..."/>
            <button onClick={addTodo}>추가</button>
            <hr/>
            <div>
                {todos.map(todo => (
                    <div key={todo.id}>
                        <input type="checkbox"
                            checked={todo.completed}
                            onChange={()=>toggleTodo(todo)} />
                        {todo.title}
                        <button onClick={()=>deleteTodo(todo.id)}>삭제</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FirestoreTodoApp;