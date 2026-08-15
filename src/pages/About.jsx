import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About Us</h1>
        <p>
          Welcome to our website! We are passionate about providing the best
          experience for our customers. Our platform is designed to make your
          journey easier, faster, and more enjoyable.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>🎯 Our Mission</h3>
            <p>
              To deliver high-quality services and innovative solutions that
              help people achieve their goals.
            </p>
          </div>

          <div className="card">
            <h3>🚀 Our Vision</h3>
            <p>
              To become a trusted and leading platform that inspires growth and
              success.
            </p>
          </div>

          <div className="card">
            <h3>💡 Our Values</h3>
            <p>
              Integrity, innovation, teamwork, and customer satisfaction are at
              the heart of everything we do.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;