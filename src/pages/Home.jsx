import SearchForm from "../components/SearchForm";
import { useEffect, useState } from "react";

import {Card} from "../components/Card"

function Home() {
  const [countries, setCountries] = useState(null);
  const [searchInput, setSearchInput] = useState("")
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");
    const res = await fetch(`https://countries.dev/name/${searchInput}`)

    if (!res.ok) {
      setError("Country not found");
      setSearchResults([]);
      return;
    }

    const data = await res.json()
    setSearchResults(data);

  }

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
      <SearchForm searchInput={searchInput} setSearchInput={setSearchInput} onSearch={handleSearch} />
      {error && <p>{error}</p>}

      {countries &&
        countries.map((country) => (
          <Card key={country.name} country={country} />
      {(searchResults || countries) &&
        (searchResults ? searchResults : countries).map((country) => (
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