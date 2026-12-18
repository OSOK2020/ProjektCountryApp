import SearchForm from "../components/SearchForm";
import { useEffect, useState } from "react";
import Card from "../components/Card"

function Home() {
  const [countries, setCountries] = useState(null);
  const [searchInput, setSearchInput] = useState("")
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setError("");

    if (searchInput.trim() === "") {
      setError("Please enter a country name");
      return;
    }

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
        "https://countries.dev/countries?fields=name,capital,population,subregion,flags,area,alpha3Code,currencies"
      );

      const data = await response.json();

      setCountries(data);
    };

    getCountries();
  }, []);

  return (
    <main className="home">
      <section className="home-hero">
        <h1>Explore the world</h1>
        <p>Discover countries from around the world.</p>

        <SearchForm
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          onSearch={handleSearch}
        />

        {error && <p className="error-message">{error}</p>}
      </section>

      <section className="countries-section">
        <div className="countries-grid">
          {(searchResults || countries) &&
            (searchResults || countries).map((country) => (
              <Card key={country.alpha3Code} country={country} />
            ))}
        </div>
      </section>
    </main>
  );
}

export default Home;