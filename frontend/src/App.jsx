import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AdminPanel from './components/AdminPanel';
import StudentPanel from './components/StudentPanel';
import TakeQuiz from './components/TakeQuiz';
import Result from './components/Result';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <nav className="bg-white shadow-md p-4">
          <div className="container mx-auto flex justify-center space-x-6">
            <Link to="/admin" className="text-blue-600 font-semibold hover:text-blue-800">Admin Panel</Link>
            <Link to="/student" className="text-green-600 font-semibold hover:text-green-800">Student Panel</Link>
          </div>
        </nav>
        <div className="container mx-auto p-6">
          <Routes>
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/student" element={<StudentPanel />} />
            <Route path="/take/:quizId" element={<TakeQuiz />} />
            <Route path="/result" element={<Result />} />
            <Route path="/" element={<StudentPanel />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;