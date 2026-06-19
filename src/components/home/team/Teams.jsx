import React from "react";  
import "./teams.css";  
import Heading from "../../common/Heading";
import { team } from "../../data/Data";

const Teams = () => {
  return (
    <>
      <section className="team background">
        <div className="container">
          <Heading
            title="Meet Our Expert Agents"
            subtitle="Connect with our experienced real estate professionals to find your perfect property."
          />

          <div className="content mtop grid3">
            {team.map((val, index) => {
              return (
                <div className="box" key={index}>
                  <button className="btn3">{val.list} Listings</button>
                  <div className="details">
                    <div className="img">
                      <img src={val.cover} alt="" />
                      <i className="fa fa-circle-check"></i>
                    </div>
                    <i className="fa fa-location-dot"></i>
                    <label htmlFor="">{val.address}</label>
                    <h4>{val.name}</h4>
                    <ul>
                        {val.icon.map((icon,index)=>(
                            <li key={index}>{icon}</li>
                        ))}
                    </ul>
                    <div className="button flex">
                        <button>
                            <i className="fa fa-envelope"></i>
                            message
                        </button>
                        <button>
                            <i className="fa fa-phone-alt"></i>
                        </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Teams;
