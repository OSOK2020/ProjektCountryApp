import { Link } from "react-router-dom";

function Card({ country }) {
  return (
    <div className="country-card">
      <Link to={`/detaljer/${country.alpha3Code}`}>
        <img
          className="country-flag"
          src={country.flags.png}
          alt={`Flag of ${country.name}`}
        />

        <div className="country-info">
          <h2>{country.name}</h2>
          <p>Capital: {country.capital}</p>
        </div>
      </Link>
    </div>
  )
}

export default Card;