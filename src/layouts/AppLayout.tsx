import { Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div>
      {/* <Sidebar /> */}
      <div >
        {/* <Header /> */}
        <main >
          <Outlet />
        </main>
      </div>
    </div>
  );
}