import React from 'react';

function About() {
  return (
    <div>
      <div className="about">
        <h1>About Me</h1>
        <p>I'm Durgesh, a passionate Frontend Developer with a keen interest in creating dynamic and responsive web applications. I am currently pursuing my BCA from Ganga Institute of Technology And Management.</p>
        <p>I have a strong foundation in HTML, CSS, JavaScript, and Libraries like React.js. I am also familiar with backend technologies such as Node.js and databases like MongoDB.</p>
        <p>My goal is to leverage my skills to build innovative solutions that enhance user experience and drive business success.</p>
      </div>
      <div className="project">
        <h1 className="pro-head">My Projects</h1>
        <h3 className="pro-subtitle">I've created some Projects:</h3>
        <div className="pro-webs">
          <a href="https://coding-ninjas-beige.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Coding Ninjas Clone</a>
          <a href="https://zenny-gamma.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Zenny Watch Store</a>
          <a href="https://burger-hut-eight.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Burger Hut</a>
          <a href="https://snake-game-seven-orpin.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Snake Game</a>
          <a href="https://book-finder-gules.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Book Finder</a>
          <a href="https://netflix-rho-vert.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Netflix Clone</a>
          <a href="https://dance-website-sand.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Dance Website</a>
          <a href="https://phaton-three.vercel.app/" target="_blank" rel="noreferrer" className="pro-item">Phaton E-commerce</a>
        </div>
      </div>
      <div className="experience">
        <h1>Experience</h1>
        <h3 className="pro-subtitle">I've some Internship Experience:</h3>
        <div className="experiences">
          <div className="exp">
            <span className="exp-title">Phaton, July 2025 - October 2025</span>
            <p>During this Internship as a Frontend Developer I worked on an e-commerce project called "Phaton", where I was responsible for building the entire Frontend using React.js and Tailwind CSS. I implemented responsive UI components, integrated reusable design patterns, and optimized the overall user experience. While working on this project, I gained hands-on experience in component-based architecture, state management, and responsive design, ensuring the application worked seamlessly across different devices. This project helped me improve my problem-solving skills, frontend development best practices, and ability to deliver clean, maintainable code.</p>
          </div>
          <div className="exp">
            <span className="exp-title">GaoTek, July 2025 - October 2025</span>
            <p>During my internship at #Gao Tek as a Web Content Uploading Intern, I have gained hands-on experience in website development and content management. So far, I have successfully created 5 websites and uploaded 20 products, while actively continuing to work on ongoing tasks.</p>
          </div>
          <div className="exp">
            <span className="exp-title">CodexIntern, February 2025 - March 2025</span>
            <p>I have completed a 1 month internship as a Front-End Developer Intern at #CodexIntern, where I was assigned a coding ninjas website clone and I built the whole Coding Ninjas website using HTML, Tailwind, and React.js for the only Frontend Purpose.</p>
          </div>
          <div className="exp">
            <span className="exp-title">Cognifyz technologies, January 2025 - February 2025</span>
            <p>I have completed a 1 month internship as a Full Stack Development Intern at #Cognifyz Technologies, where I was assigned 5 tasks and successfully completed them using HTML, CSS, and JavaScript.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
