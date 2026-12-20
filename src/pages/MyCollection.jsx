import { useEffect, useState, useContext } from "react";
import NotesForm from "../components/NotesForm";
import "./MyCollection.css";
import { FavoritesContext } from "../context/FavoritesContext";

function MyCollection() {
  const { removeFavorite, isFavorite } =
    useContext(FavoritesContext);

  const [savedNotes, setSavedNotes] = useState([]);

  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");

    if (storedNotes) {
      const parsedNotes = JSON.parse(storedNotes);
    }
  }, [savedNotes]);

  return (
    <>
      <section className="favsDisplay">
        <h1>Min samling</h1>
        <h2>Mina favoriter</h2>
        <p>Inga favoriter ännu, markera några på huvudsidan!</p>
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
