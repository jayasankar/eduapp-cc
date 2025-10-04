import { Link, useLocation } from 'react-router-dom';

/**
 * Navigation Bar Component
 * Provides navigation links to all main pages of the application
 */
const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-primary-700 text-white w-full">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-primary-200 transition-colors">
          Learning App
        </Link>

        <ul className="flex gap-8 list-none m-0 p-0">
          <li>
            <Link
              to="/"
              className={`hover:text-primary-200 transition-colors ${isActive('/') ? 'text-primary-200 font-semibold' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/questions"
              className={`hover:text-primary-200 transition-colors ${isActive('/questions') ? 'text-primary-200 font-semibold' : ''}`}
            >
              Questions
            </Link>
          </li>
          <li>
            <Link
              to="/exams"
              className={`hover:text-primary-200 transition-colors ${isActive('/exams') ? 'text-primary-200 font-semibold' : ''}`}
            >
              Exams
            </Link>
          </li>
          <li>
            <Link
              to="/take-exam"
              className={`hover:text-primary-200 transition-colors ${isActive('/take-exam') ? 'text-primary-200 font-semibold' : ''}`}
            >
              Take Exam
            </Link>
          </li>
          <li>
            <Link
              to="/results"
              className={`hover:text-primary-200 transition-colors ${isActive('/results') ? 'text-primary-200 font-semibold' : ''}`}
            >
              Results
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
