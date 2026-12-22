import { useEffect, useState, useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";
import NotesForm from "../components/NotesForm";
import Card from "../components/Card";
import "./MyCollection.css";

function MyCollection() {
  const { removeFavorite, favorites } = useContext(FavoritesContext);
  const [countries, setCountries] = useState([]);
  const [favesToRender, setFavesToRender] = useState([]);
  const [savedNotes, setSavedNotes] = useState(null);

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

  function getNotes(countryId) {
    const storedNotes = localStorage.getItem(`notesFor${countryId}`);

    if (storedNotes) {
      return JSON.parse(storedNotes);
    }
  }

  function updateNotes(countryId, notes) {
    setSavedNotes((note) => ({
      ...note,
      [countryId]: notes,
    }));
  }

  useEffect(() => {
    const notes = {};

    favorites.forEach((favorite) => {
      const storedNotes = localStorage.getItem(`notesFor${favorite}`);

      if (storedNotes) {
        notes[favorite] = JSON.parse(storedNotes);
      }
    });

    setSavedNotes(notes);
  }, [favorites]);

  return (
    <>
      <section className="favsDisplay">
        <h1>Min samling</h1>
        <h2>Mina favoriter</h2>
        <article className="cardsContainer">
          {favesToRender.length > 0 ? (
            favesToRender.map((fave) => {
              const notes =
                savedNotes[fave.alpha3Code] || getNotes(fave.alpha3Code);

              return (
                <div className="faveCard" key={fave.alpha3Code}>
                  <Card country={fave} />

                  {notes && (
                    <div className="notes">
                      <h3>Mina anteckningar</h3>
                      <p>{notes.notes}</p>
                      <p>Betyg: {notes.score}/5</p>
                    </div>
                  )}

                  <button
                    className="collectionRemoveBtn"
                    onClick={() => removeFavorite(fave.alpha3Code)}
                  >
                    Ta bort från favoriter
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
        <NotesForm onSave={updateNotes} />
      </section>
    </>
  );
}

export default MyCollection;
