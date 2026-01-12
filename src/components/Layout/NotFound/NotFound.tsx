
import { useNavigate } from 'react-router-dom';
import { useShoeContext } from '../../../context/ShoeContext';
import './NotFound.scss';


function NotFound() {
  const {  resetQuiz } = useShoeContext();

  const navigate = useNavigate();

  return (
    <div className="loading">
        <p>Question not found. Please restart the quiz.</p>
        <button
          className="loading-restart"
          onClick={() => {
            resetQuiz();
            navigate('/');
          }}
        >
          Back to Start
        </button>
      </div>
  )
}

export default NotFound