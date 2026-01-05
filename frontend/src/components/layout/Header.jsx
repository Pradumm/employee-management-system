import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between  sticky top-0 z-40">

      {/* LEFT: Logo + Title */}
      <div className="flex  items-center gap-4 ">
        <div className="w-16 h-16 bg-blue-600  flex items-center justify-center">
          {/* LOGO – matches screenshot style */}
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 2h6a2 2 0 012 2v2h2a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h2V4a2 2 0 012-2z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 6h6" />
          </svg>
        </div>

        <h1 className="text-xl font-semibold text-gray-900">
          Employee Management
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6 relative">

        {/* Notification */}
        <button className="text-gray-500 hover:text-gray-700">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5"
            />
          </svg>
        </button>

        {/* Profile */}
        <div className="relative pr-5">
          <div
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 cursor-pointer select-none"
          >
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 font-semibold flex items-center justify-center">
              {user?.name?.charAt(0)?.toUpperCase() || 'P'}
            </div>

            <div className="leading-none ">
              <span className="text-sm font-medium text-gray-900">
                {user?.name || 'Pradumm Khare'}
              </span>
              <p className="text-xs text-gray-500 ">
                {user?.email || 'kpradumm@gmail.com'}
              </p>
            </div>

            {/* Down Arrow */}
            <svg
              className={`w-4 h-4 text-gray-500 transition-transform ${
                open ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Delete / Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
