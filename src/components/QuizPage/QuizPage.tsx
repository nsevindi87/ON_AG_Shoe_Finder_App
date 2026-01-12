import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShoeContext } from '../../context/ShoeContext';
import NotFound from '../Layout/NotFound/NotFound';
import Loading from '../Layout/Loading/Loading';
import './QuizPage.scss';

function QuizPage() {
  const { currentQuestionId, isFinished, isLoading, handleAnswerClick, questions } = useShoeContext();
  const currentQuestion = questions?.find(question => question.id === currentQuestionId);
  const navigate = useNavigate();

  if (!currentQuestion) {
    return (
      <NotFound />
    );
  }

  useEffect(() => {
    if (isFinished && !isLoading) navigate('/result');
  }, [isFinished, isLoading, navigate]);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <section className="question-screen">
          <div className="top-info">
            <p className="quiz-tag">TRY ON QUIZ</p>
            <p className="risk-free">30 DAYS RISK FREE</p>
          </div>
          <div key={currentQuestionId} className="question-content">
            <h2 className="question-text">{currentQuestion.copy}</h2>
            <div className="answer-wrapper">
              {currentQuestion.answers.map((answer, index) => (
                <button
                  key={index}
                  className="option-button"
                  onClick={() => handleAnswerClick(answer)}
                >
                  {answer.copy}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default QuizPage;