import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Questions from './pages/Questions';
import Exams from './pages/Exams';
import TakeExam from './pages/TakeExam';
import Results from './pages/Results';

/**
 * Main App Component
 * Sets up routing and navigation for the learning management application
 */
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/take-exam" element={<TakeExam />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
