import { useState, useEffect } from 'react';
import { fetchQuizzes } from '../api';
import { Link } from 'react-router-dom';

export default function StudentPanel() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    fetchQuizzes().then(res => setQuizzes(res.data));
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">🎓 Available Quizzes</h2>
      {quizzes.length === 0 ? (
        <p className="text-gray-500">No quizzes yet. Check back later.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quizzes.map(quiz => (
            <Link key={quiz.id} to={`/take/${quiz.id}`} className="block bg-blue-50 p-4 rounded-xl hover:shadow-md transition">
              <h3 className="text-xl font-semibold">{quiz.title}</h3>
              <p className="text-sm text-gray-500 mt-2">Click to start →</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}