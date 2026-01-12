import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="hero" className="hero">
      <div className="overlay">
        <h1>Transform Your Body</h1>
        <p>Join FitLife Gym and achieve your fitness goals today!</p>
        <button className="join-btn" onClick={() => navigate("/join")}>
          Join Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
