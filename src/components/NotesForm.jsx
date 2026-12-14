import "./NotesForm.css";

function NotesForm() {
  return (
    <form
      className="notesForm"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <label htmlFor="countrySelect">
        Välj en av dina favoriter att lägga till en anteckning på
      </label>
      <select name="countrySelect" required>
        <option value="">Välj favorit</option>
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
        max={10}
        min={1}
        placeholder="?/10"
      />
      <button type="submit">Spara</button>
    </form>
  );
}

export default NotesForm;
