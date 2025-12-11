import { useState } from "react";
import axios from "axios";
// UserList.jsx
export default function UserList() {
    // 1. 상태변수 생성
    const [users, setUsers] = useState(null);   // 데이터 저장
    const [loading, setLoading] = useState(true); // 데이터 요청하고 로딩상태
    const [error, setError] = useState(null);

    // 2. useEffect: 컴포넌트가 화면에 처음 나타날 때 API Call 수행
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setError(null);
                setUsers(null);
                setLoading(true);
                // 요청 보내고 응답을 기다림
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                // 정상적으로 응답을 받은 경우
                setUsers(response.data);
            } catch (error) {
                console.log("Fetch error: " + error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers(); // 함수 호출
    }, []);

    // 화면 랜더링
    if (loading) return <h2>로딩중... 잠시 기다려주세요</h2>;
    if (error) return <h2>데이터 검색 오류 발생..</h2>
    if (!users) return null;

    return (
        <div>
            <h1>User List</h1>
            {users.map(user => (
                <li key={user.id}>
                    {user.name} ({user.email})
                </li>
            ))}
        </div>
    )
}