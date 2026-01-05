import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Sidebar from './Sidebar';
import Header from './Header';
import LoadingSpinner from '../common/LoadingSpinner';

const MainLayout = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <LoadingSpinner fullScreen />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <Header />

      <div className="flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Content */}
        <main className="ml-64 pt-6 px-6 w-full">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default MainLayout;
