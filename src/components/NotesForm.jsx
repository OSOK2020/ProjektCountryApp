import "./NotesForm.css";
import { FavoritesContext } from "../context/FavoritesContext";
import { useContext } from "react";

function NotesForm({ onSave }) {
  const { favorites } = useContext(FavoritesContext);

  function saveNotes() {
    const toSave = {
      country: document.getElementById("countrySelect").value,
      notes: document.getElementById("notes").value,
      score: document.getElementById("score").value,
    };

    localStorage.setItem(`notesFor${toSave.country}`, JSON.stringify(toSave));

    onSave(toSave.country, toSave);
    resetFields();
  }

  function resetFields() {
    document.getElementById("countrySelect").value = "";
    document.getElementById("notes").value = "";
    document.getElementById("score").value = "";
  }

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
      <select className="formSelect" name="countrySelect" id="countrySelect" required>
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
        className="commentInput"
        name="notes"
        id="notes"
        required
        placeholder="Dina anteckningar..."
      />
      <label htmlFor="score">Ditt betyg:</label>
      <input
        type="number"
        className="commentInput"
        name="score"
        id="score"
        max={5}
        min={1}
        placeholder="?/5"
      />
      <button className="saveBtn" type="submit">Spara</button>
    </form>
  );
}

export default NotesForm;
