import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/quizzes', (req, res) => {
  const quizzes = db.prepare('SELECT * FROM quizzes').all();
  res.json(quizzes);
});

app.post('/api/quizzes', (req, res) => {
  const { title } = req.body;
  const stmt = db.prepare('INSERT INTO quizzes (title) VALUES (?)');
  const info = stmt.run(title);
  res.json({ id: info.lastInsertRowid, title });
});

app.delete('/api/quizzes/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM quizzes WHERE id = ?').run(id);
  res.sendStatus(200);
});

app.get('/api/questions/:quizId', (req, res) => {
  const { quizId } = req.params;
  const questions = db.prepare('SELECT * FROM questions WHERE quiz_id = ?').all(quizId);
  res.json(questions);
});

app.post('/api/questions', (req, res) => {
  const { quiz_id, question, option1, option2, option3, option4, answer } = req.body;
  const stmt = db.prepare(`
    INSERT INTO questions (quiz_id, question, option1, option2, option3, option4, answer)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(quiz_id, question, option1, option2, option3, option4, answer);
  res.json({ id: info.lastInsertRowid });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));