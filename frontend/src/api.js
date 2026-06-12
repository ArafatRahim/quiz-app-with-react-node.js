import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchQuizzes = () => API.get('/quizzes');
export const createQuiz = (title) => API.post('/quizzes', { title });
export const deleteQuiz = (id) => API.delete(`/quizzes/${id}`);
export const fetchQuestions = (quizId) => API.get(`/questions/${quizId}`);
export const createQuestion = (data) => API.post('/questions', data);