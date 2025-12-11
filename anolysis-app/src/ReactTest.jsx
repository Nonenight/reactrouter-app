import { use, useState } from "react";

// ReactTest.jsx
export default function ReactTest() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    return (
        <div style={{ padding: '20px'}}>
            <h1>성능 측정</h1>
            <div>
                <h2>카운터: {count}</h2>
                <button onClick={() => setCount(count + 1)}>ADD Count</button>
            </div>
            <br />
            <div style={{ marginTop: '20px' }}>
                <input value={text} onChange={(e)=>setText(e.target.value)}
                placeholder="아무거나 입력하세요"
                style={{ padding: '10px', width: '300px '}}/>
            </div>
            <ItemList count={count}/>
        </div>
    )
}

//무거운 연산의 컴포넌트
function ItemList({ count }) {
    const items = [];
    for(let i = 0; i < 3000; i++) {
        items.push({ id: i, value: count * i });
    }
    return (
        <div style={{ marginTop: '20px' }}>
            <h3>아이템 리스트</h3>
            <div>
                {items.slice(0, 10).map(item => (
                    <Item key={item.id} item={item}></Item>
                ))}
            </div>
        </div>
    )
}
function Item({ item }) {
    let result = 0;
    for (let i = 0; i < 100000; i++) {
        result += item.value;
    }
    return (
        <div style={{ padding: '5px', borderBottom: '1px'}}>

        </div>
    )
}