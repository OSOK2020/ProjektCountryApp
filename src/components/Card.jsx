function Card({ country }) {
  return (
    <div>
      <p>{country.flag}</p>

      <h2>{country.name}</h2>
      <p>Capital: {country.capital}</p>
      <p>Population: {country.population}</p>
      <p>Subregion: {country.subregion}</p>
      <p>Area: {country.area}</p>
      {/* <p>Currencies: {country.currencies[0].name}</p> */}
    </div>
  );
}

export default Card;