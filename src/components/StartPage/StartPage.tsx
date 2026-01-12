import { useNavigate } from 'react-router-dom';
import './StartPage.scss';

const StartPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="start-screen">
        <div className="content-wrapper">
          <h1 className="title">
            Take the quiz <br />
            and try your first pair!
          </h1>

          <div className="button-section">
            <button className="try-button" onClick={() => navigate('/quiz')}>
              Try On Trial
            </button>
            <p className="sub-text">30 Days risk free</p>
          </div>
        </div>
        <div className="image-container">
          <img src="/assets/Background Image Start Screen.png" alt="Runner" className="runner-img" />
        </div>
      </div>
    </>
  )
}

export default StartPage
