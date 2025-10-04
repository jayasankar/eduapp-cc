import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

/**
 * Layout Component
 * Provides consistent layout structure across all pages
 * Includes header (navbar) and main content area
 */
const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 shadow-sm">
        <Navbar />
      </header>

      {/* Main Content Area */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {children || <Outlet />}
      </main>

      {/* Footer (optional) */}
      <footer className="bg-gray-800 text-white py-6 mt-auto">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">© 2025 Student Learning Management. Built with ❤️ for better learning.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
