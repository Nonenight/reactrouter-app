// Problem4.jsx
// 4) 모든 컴포넌트를 처음에 로드
// lazy를 사용해서 필요할 때만 로드(Lazy Loading)
import { lazy, Suspend, Suspense, useState } from 'react';

const Dashboard = lazy(() => import ('./pages/Dashboard'));
const UserProfile = lazy(() => improt ('./pages/UserProfile'));
const Settings = lazy(() => improt ('./pages/Settings'));
const Analytics = lazy(() => improt ('./pages/Analytics'));
const AdminPanel = lazy(() => improt ('./pages/AdminPanel'));

function App() {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
        case 'dashboard' : return <Dashboard />;
        case 'profile' : return <UserProfile />;
        case 'settings' : return <Settings />;
        case 'analytics' : return <Analytics />;
        case 'admin' : return <AdminPanel />;
    }
  }
  // 버튼 클릭에 따라 선택적으로 컴포넌트 표시
  return (
    <div>
      <nav>
        <button onClick={() => setPage('dashboard')}>대시보드</button>
        <button onClick={() => setPage('profile')}>프로필</button>
        <button onClick={() => setPage('settings')}>설정</button>
        <button onClick={() => setPage('analytics')}>분석</button>
        <button onClick={() => setPage('admin')}>관리자</button>
      </nav>

    {/* 로딩 중에 표시할 UI */}
    <Suspense fallback={<div>페이지 로딩 중...</div>}>
        {renderPage()}
    </Suspense>
    </div>
  );
}
// lazy, suspense를 사용하면 해당 페이지를 발표할 때만 코드를 다운로드함. 초기 번들 크기가 줄어들어 첫 로딩이 빨라짐.