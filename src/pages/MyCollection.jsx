import NotesForm from "../components/NotesForm";
import "./MyCollection.css";

function MyCollection() {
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
        <NotesForm/>
      </section>
    </>
  );
}

export default MyCollection;
