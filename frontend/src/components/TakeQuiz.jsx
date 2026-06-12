import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuestions } from '../api';

export default function TakeQuiz() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    fetchQuestions(quizId).then(res => setQuestions(res.data));
  }, [quizId]);

  const handleAnswer = (qIndex, selected) => {
    setAnswers({ ...answers, [qIndex]: selected });
  };

  const submitQuiz = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) score++;
    });
    navigate('/result', { state: { score, total: questions.length } });
  };

  if (!questions.length) return <div className="text-center text-gray-500">Loading questions...</div>;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">📝 Answer the questions</h2>
      {questions.map((q, idx) => (
        <div key={q.id} className="mb-6 border-b pb-4">
          <p className="font-semibold mb-2">{idx+1}. {q.question}</p>
          <div className="space-y-1 ml-4">
            {[q.option1, q.option2, q.option3, q.option4].map(opt => (
              <label key={opt} className="flex items-center gap-2">
                <input type="radio" name={`q${idx}`} value={opt} checked={answers[idx] === opt} onChange={() => handleAnswer(idx, opt)} />
                {opt}
              </label>
            ))}
          </div>
        </div>
      ))}
      <button onClick={submitQuiz} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 mt-4">Submit Quiz</button>
    </div>
  );
}