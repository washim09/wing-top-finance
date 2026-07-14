import { Menu, Bell, LogOut } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { toggleSidebar } from '@/store/slices/uiSlice';
import { logout } from '@/store/slices/authSlice';
import { getInitials } from '@/lib/utils';

export default function AdminHeader() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 lg:px-6">
      <button
        className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-50"
        onClick={() => dispatch(toggleSidebar())}
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-neutral-500 hover:bg-neutral-50">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error" />
        </button>

        <div className="flex items-center gap-2 border-l border-neutral-200 pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700">
            {user ? getInitials(user.name) : 'A'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-neutral-900">{user?.name || 'Admin'}</p>
            <p className="text-xs text-neutral-500">{user?.role || 'Administrator'}</p>
          </div>
        </div>

        <button
          className="rounded-lg p-2 text-neutral-500 hover:bg-red-50 hover:text-red-600"
          onClick={handleLogout}
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
