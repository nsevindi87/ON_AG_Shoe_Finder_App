import './Loading.scss';

const Loading = () => {
  return (
    <div className="loader-screen">
          <div className="loader-content">
            <img
              src="/assets/loader.gif"
              alt="Loading..."
              className="loader-icon"
            />
            <p className="loading-text">We're running to get your results.</p>
          </div>
        </div>
  )
}

export default Loading