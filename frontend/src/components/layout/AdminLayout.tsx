import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import { useAppSelector } from '@/hooks';
import { cn } from '@/lib/utils';

export default function AdminLayout() {
  const { sidebarOpen } = useAppSelector((state) => state.ui);

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <AdminSidebar />
      <div
        className={cn(
          'flex flex-1 flex-col transition-all duration-300',
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        )}
      >
        <AdminHeader />
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
