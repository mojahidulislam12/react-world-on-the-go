import React, { useState } from "react";
import "./Country.css";
const Country = ({ country, handleVisitedCountries }) => {
  // console.log(country.area.area);
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    console.log("Btn click");
    //setVisited(true);
    // if (visited) {
    //   setVisited(false);
    // } else {
    //   setVisited(true);
    // }
    setVisited(visited ? false : true);
    handleVisitedCountries(country);
  };
  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt="" />
      <h3>Name:{country.name.common}</h3>
      <p>Population:{country.population.population}</p>
      <p>
        Area:{country.area.area}{" "}
        {country.area.area > 300000 ? "Big Country" : "Small Country"}
      </p>
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
