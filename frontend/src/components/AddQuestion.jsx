import { useState } from 'react';
import { createQuestion } from '../api';

export default function AddQuestion({ quiz, onComplete }) {
  const [form, setForm] = useState({
    question: '', option1: '', option2: '', option3: '', option4: '', answer: ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.question || !form.option1 || !form.option2 || !form.option3 || !form.option4 || !form.answer) {
      alert('Please fill all fields');
      return;
    }
    await createQuestion({ quiz_id: quiz.id, ...form });
    alert('Question added!');
    setForm({ question: '', option1: '', option2: '', option3: '', option4: '', answer: '' });
    onComplete();
  };

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">✏️ Add Question to "{quiz.title}"</h3>
      <input name="question" placeholder="Question" value={form.question} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
      <input name="option1" placeholder="Option 1" value={form.option1} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
      <input name="option2" placeholder="Option 2" value={form.option2} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
      <input name="option3" placeholder="Option 3" value={form.option3} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
      <input name="option4" placeholder="Option 4" value={form.option4} onChange={handleChange} className="w-full border p-2 rounded mb-2" />
      <select name="answer" value={form.answer} onChange={handleChange} className="w-full border p-2 rounded mb-4">
        <option value="">-- Correct Answer --</option>
        <option>{form.option1}</option><option>{form.option2}</option>
        <option>{form.option3}</option><option>{form.option4}</option>
      </select>
      <div className="flex gap-2">
        <button onClick={submit} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">Save</button>
        <button onClick={onComplete} className="bg-gray-300 px-4 py-2 rounded-lg">Cancel</button>
      </div>
    </div>
  );
}