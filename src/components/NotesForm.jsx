import "./NotesForm.css";
import { FavoritesContext } from "../context/FavoritesContext";
import { useContext } from "react";

function NotesForm() {
  const { favorites } = useContext(FavoritesContext);

  function saveNotes() {
    const toSave = {
      country: document.getElementById("countryselect").value,
      notes: document.getElementById("notes").value,
      score: document.getElementById("score").value,
    };

    localStorage.setItem("notes", JSON.stringify(toSave));
  }

  console.log(favorites);

  return (
    <form
      className="notesForm"
      onSubmit={(e) => {
        (e.preventDefault(), saveNotes());
      }}
    >
      <label htmlFor="countrySelect">
        Välj en av dina favoriter att lägga till en anteckning på
      </label>
      <select name="countrySelect" id="countrySelect" required>
        <option value="">Välj favorit</option>
        {favorites.map((favorite, i) => {
          return (
            <option key={i} value={favorite}>
              {favorite}
            </option>
          );
        })}
      </select>
      <input
        type="text"
        name="notes"
        id="notes"
        required
        placeholder="Dina anteckningar..."
      />
      <label htmlFor="score">Ditt betyg</label>
      <input
        type="number"
        name="score"
        id="score"
        max={5}
        min={1}
        placeholder="?/5"
      />
      <button type="submit">Spara</button>
    </form>
  );
}

export default NotesForm;
