import { useState, useEffect } from 'react';
import { fetchQuizzes, createQuiz, deleteQuiz } from '../api';
import AddQuestion from './AddQuestion';

export default function AdminPanel() {
  const [quizzes, setQuizzes] = useState([]);
  const [newQuizTitle, setNewQuizTitle] = useState('');
  const [selectedQuiz, setSelectedQuiz] = useState(null);

  useEffect(() => { loadQuizzes(); }, []);

  const loadQuizzes = async () => {
    const res = await fetchQuizzes();
    setQuizzes(res.data);
  };

  const addQuiz = async () => {
    if (!newQuizTitle.trim()) return;
    await createQuiz(newQuizTitle);
    setNewQuizTitle('');
    loadQuizzes();
  };

  const removeQuiz = async (id) => {
    if (window.confirm('Delete this quiz and all its questions?')) {
      await deleteQuiz(id);
      loadQuizzes();
      if (selectedQuiz?.id === id) setSelectedQuiz(null);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">📚 Manage Quizzes</h2>
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            className="border rounded-lg p-2 flex-1"
            placeholder="New quiz title"
            value={newQuizTitle}
            onChange={(e) => setNewQuizTitle(e.target.value)}
          />
          <button onClick={addQuiz} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">+ Create</button>
        </div>
        <ul className="space-y-2">
          {quizzes.map((quiz) => (
            <li key={quiz.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
              <span className="font-medium">{quiz.title}</span>
              <div className="space-x-2">
                <button onClick={() => setSelectedQuiz(quiz)} className="text-blue-600 hover:underline">Add Questions</button>
                <button onClick={() => removeQuiz(quiz.id)} className="text-red-500 hover:text-red-700">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        {selectedQuiz ? <AddQuestion quiz={selectedQuiz} onComplete={() => setSelectedQuiz(null)} /> : <div className="text-center text-gray-400">Select a quiz to add questions.</div>}
      </div>
    </div>
  );
}