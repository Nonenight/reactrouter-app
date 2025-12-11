// Problem5.jsx
// 5) 10,000개 아이템을 모두 렌더링
// 10000개의 DOM 노드가 생성됨
// react-window 모듈을 설치, npm install react-window
// react-window는 화면에 보이는 항목만 렌더링. 스크롤링하면 재사용해서 보여지게 함. 10000개의 아이템이 있어도
// 실제 DOM에는 10~20개만 생성되게 만든다.
function LongList() {
  const items = Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    title: `아이템 ${i}`,
    description: `설명 ${i}`
  }));

  return (
    <div style={{ height: '600px', overflow: 'auto' }}>
      {items.map(item => (
        <div 
          key={item.id} 
          style={{ 
            padding: '20px', 
            borderBottom: '1px solid #ddd' 
          }}
        >
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}