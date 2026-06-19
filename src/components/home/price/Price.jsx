import React from "react";
import './price.css'
import PriceCard from "./PriceCard";
import Heading from "../../common/Heading";

const Price = () => {
  return (
    <>
      <section className="price padding">
        <div className="container">
          <Heading
            title="Select Your Perfect Package"
            subtitle="Find the ideal plan that fits your needs and budget. Unlock exclusive features and benefits today!"
          />
          <PriceCard />
        </div>
      </section>
    </>
  );
};

export default Price;
