import React from 'react';

function Hero() {
  return (
    <div className="hero">
      <div className="right">
        <h1>Hi, I am Durgesh</h1>
        <h2>Frontend Developer</h2>
        <p>I'm doing BCA from Ganga Institute of Technology And Management. I'm looking for a job as a Frontend and Back-end Developer with good understanding of Html, CSS, JavaScript, Nodejs, Reactjs, MongoDB, etc...</p>
        <div className="buttton">
          <button className="h-btn">Hire Me</button>
          <button className="talk-btn" onClick={() => window.location.href = '/contact'}>Let's Talk</button>
        </div>
        <div className="social-media">
          <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></li>
          <li><a href="https://www.instagram.com/_pandit_959/" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></li>
          <li><a href="https://www.linkedin.com/in/durgesh2418" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin-in"></i></a></li>
        </div>
      </div>
      <div className="left">
        <div className="image">
          <img src="/Pic.jpg" alt="Profile" />
        </div>
      </div>
    </div>
  );
}

export default Hero;
