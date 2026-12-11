import SearchForm from "../components/SearchForm";
import { useEffect, useState } from "react";


function Home() {
  const [countries, setCountries] = useState(null);
  const [searchInput, setSearchInput] = useState("")

  useEffect(() => {
    const getCountries = async () => {
      const response = await fetch(
        "https://countries.dev/countries?fields=name,capital,population,subregion,flag"
      );

      const data = await response.json();
      setCountries(data);
    };

    getCountries();
  }, []);

  return (
    <>
      <h1>Countries</h1>
      <SearchForm searchInput={searchInput} setSearchInput={setSearchInput} />

      {countries &&
        countries.map((country) => (
          <div key={country.name}>

            <p>Name: {country.name}</p>
            <p>Capital: {country.capital}</p>
            <p>Population: {country.population}</p>
            <p>Subregion: {country.subregion}</p>
          </div>
        ))}
    </>
  );
}

export default Home;
