import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShoeContext } from '../../context/ShoeContext';
import './ResultPage.scss';

function ResultPage() {
  const { shoes, handleRestart, isFinished, resetQuiz } = useShoeContext();
  const navigate = useNavigate();

  const sortedShoes = [...shoes]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const bestMatch = sortedShoes[0];
  const similarMatch = sortedShoes[1];

  useEffect(() => {
    if (!isFinished) {
      resetQuiz();
      navigate('/');
    }
  }, [isFinished, resetQuiz, navigate]);
  
  if (!isFinished) {
    return null;
  }

  return (
    <div className="result-screen">
      <section className="header-section">
        <h1>Congratulations!</h1>
        <p>
          Based on your selection we've decided on the <strong>{bestMatch.name}</strong> and 
          <strong> {similarMatch.name}</strong>! Enjoy the 30 day trial!
        </p>
      </section>

      <div className="shoes-container">
        {sortedShoes.map((shoe, index) => (
          <div key={shoe.id} className="shoe-item">
            {index === 1 && <h2 className="section-title">Similar profiles</h2>}
            
            <div className="shoe-card">
              <img
                src={`/assets/${shoe.name}.png`}
                alt={shoe.name}
              />
              <div className="shoe-info">
                <h3>{shoe.name}</h3>
                <p className="description">
                  Your perfect partner in the world's lightest fully-cushioned shoe.
                </p>
                <div className="price-line">
                  <span>200 CHF</span> | <span>Neon & Grey</span>
                </div>
                <a 
                  className="shop-button" 
                  href="https://www.on.com" 
                  target="_blank" 
                  rel="noreferrer"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="restart-quiz" onClick={handleRestart}>
        <span>?</span> Restart Quiz
      </button>
    </div>
  );
}

export default ResultPage;
