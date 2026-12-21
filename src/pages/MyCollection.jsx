import { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import NotesForm from "../components/NotesForm";
import Card from "../components/Card";
import "./MyCollection.css";

function MyCollection() {
  const { removeFavorite, favorites } = useContext(FavoritesContext);

  const [savedNotes, setSavedNotes] = useState([]);
  const [countries, setCountries] = useState([]);
  const [favesToRender, setFavesToRender] = useState([]);

  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");

    if (storedNotes) {
      const parsedNotes = JSON.parse(storedNotes);
    }
  }, [savedNotes]);

  useEffect(() => {
    const getCountries = async () => {
      const response = await fetch(
        "https://countries.dev/countries?fields=name,capital,population,subregion,flags,area,alpha3Code,currencies",
      );

      const data = await response.json();
      setCountries(data);
    };
    getCountries();
  }, []);

  useEffect(() => {
    const findFavorites = async () => {
      const matchingFavorites = countries.filter((country) =>
        favorites.includes(country.alpha3Code),
      );
      setFavesToRender(matchingFavorites);
    };
    findFavorites();
  }, [countries, favorites]);

  return (
    <>
      <section className="favsDisplay">
        <h1>Min samling</h1>
        <h2>Mina favoriter</h2>
        <article className="cardsContainer">
          {favesToRender.length > 0 ? (
            favesToRender.map((fave, i) => {
              return (
                <div className="faveCard">
                  <Card key={i} country={fave} />
                  <button
                    onClick={() => {
                      removeFavorite(fave.alpha3Code);
                    }}
                  >
                    Ta bort
                  </button>
                </div>
              );
            })
          ) : (
            <p>Inga favoriter ännu, markera några på huvudsidan!</p>
          )}
        </article>
      </section>
      <section className="formSection">
        <h2>Mina anteckningar</h2>
        <p>Här kan du lägga till anteckningar och betygsätta dina favoriter</p>
        <NotesForm />
      </section>
    </>
  );
}

export default MyCollection;
