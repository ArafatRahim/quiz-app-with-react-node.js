import { useLocation, Link } from 'react-router-dom';

export default function Result() {
  const { state } = useLocation();
  const { score, total } = state || { score: 0, total: 0 };
  const percent = total ? (score / total) * 100 : 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">🎉 Your Result</h2>
      <p className="text-xl">Score: {score} / {total}</p>
      <p className="text-lg mt-2">{percent.toFixed(1)}%</p>
      <div className="mt-6">
        <Link to="/student" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Take Another Quiz</Link>
      </div>
    </div>
  );
}