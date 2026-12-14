import SearchForm from "../components/SearchForm";
import { useEffect, useState } from "react";

import {Card} from "../components/Card"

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
          <Card key={country.name} country={country} />
        ))}
    </>
  );
}

export default Home;