import React from 'react';
// import '../common/footer/footer.css';
import '../../App.css'

const Back = ({ name, title, cover }) => {
  return (
    <div className="back-section" style={{ backgroundImage: `url(${cover})` }}>
      <div className="overlay"></div>
      <div className="back-content container">
        <span>{name}</span>
        <h1>{title}</h1>
      </div>
    </div>
  );
};

export default Back;
