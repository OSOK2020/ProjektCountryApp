import { Link } from "react-router-dom";

function Card({ country }) {
  return (
    <div>
      <Link to={`/detaljer/${country.alpha3Code}`}>
        <img src={country.flags.png} alt={`Flag of ${country.name}`} />

        <h2>{country.name}</h2>
        <p>Capital: {country.capital}</p>
        {/* <p>Population: {country.population}</p>
        <p>Subregion: {country.subregion}</p>
        <p>Area: {country.area}</p> */}
        {/* <p>Code: {country.alpha3Code}</p> */}
        {/* <p>Currencies: {country.currencies[0].name}</p> */}
      </Link>
    </div>
  );
}

export default Card;