import React from "react";
import './about.css';
import img from "../images/about.jpg";
import family from "../images/family_home.jpg";
import Back from "../common/Back";
import Heading from "../common/Heading";

const About = () => {
  return (
    <>
      <section className="about">
        <Back name="About Us" title="About Us - Who We Are?" cover={img} />
        <div className="container about-grid">
          <div className="about-text">
            <Heading
              title="Our Agency Story"
              subtitle="Learn about our journey and how we work"
            />
            <p>
              Founded in 2018, our agency started with a passion for helping
              businesses thrive in the digital landscape. We saw a need for
              transparent, results-driven marketing solutions and built our
              team with experts dedicated to achieving client success through
              innovative strategies and collaborative partnerships.
            </p>
            <p>
              Our process begins with understanding your unique goals. From
              there, we develop tailored strategies, execute campaigns with
              precision, and continuously analyze results to optimize
              performance. We believe in clear communication and work closely
              with you every step of the way.
            </p>
            <button className="btn2">More About Us</button>
          </div>
          <div className="about-image">
            <img src={family} alt="About Us" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
