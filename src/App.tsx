import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShoeProvider } from './context/ShoeContext';
import Quiz from './components/QuizPage/QuizPage';
import Result from './components/ResultPage/ResultPage';
import Header from './components/Layout/Header/Header';
import StartPage from './components/StartPage/StartPage';

function App() {
  return (
    <BrowserRouter>
      <ShoeProvider>
        <Header />
        <div>
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </div>
      </ShoeProvider>
    </BrowserRouter>
  );
}
export default App
