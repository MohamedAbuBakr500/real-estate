import React from "react";
import "./awards.css";
import { awards } from "../../data/Data";
import Heading from "../../common/Heading";

const Awards = () => {
  return (
    <>
      <section className="awards padding">
        <div className="container">
          <Heading className="heading"
            title="Over 1,24,000+ Happy User Bieng With Us Still They Love Our Services"
            subtitle="Our Awards"
          />
          <div className="content grid4 mtop">
            {awards.map((val, index) => {
              return (
                <div className="box" key={index}>
                  <div className="icon">
                    <span>{val.icon}</span>
                  </div>
                  <h1>{val.num}</h1>
                  <h1>{val.name}</h1>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Awards;
