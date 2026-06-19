import React from "react";
import Heading from "../../common/Heading";
import RecentCard from "./RecentCard";
import "./recent.css";

const Recent = () => {
  return (
    <>
      <section className="recent padding">
        <div className="container">
          <Heading
            title="Newest Listings on the Market"
            subtitle="Explore our latest selection of homes, apartments, and commercial spaces available for sale or rent in your area."
          />
          <RecentCard />
        </div>
      </section>
    </>
  );
};

export default Recent;
