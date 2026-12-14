function Card({ country }) {
  return (
    <div>
      <p>{country.flag}</p>

      <h2>{country.name}</h2>
      <p>Capital: {country.capital}</p>
      <p>Population: {country.population}</p>
      <p>Subregion: {country.subregion}</p>
    </div>
  );
}

export default Card;