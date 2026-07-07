import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="content">
      <p className="small-text">Your feelings matter.</p>

      <h1>
        The Space <br />
        Your Thoughts <br />
        Have Been Missing
      </h1>

      <p className="description">
        A private digital diary where your memories, feelings and secrets stay safe.
      </p>

      <div className="buttons">
        <Link to="/register" className="primary-btn">Start Writing</Link>
        <Link to="/login" className="secondary-btn">Login</Link>
      </div>
    </div>
  );
}

export default Hero;