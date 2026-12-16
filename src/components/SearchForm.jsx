export default function SearchForm({ searchInput, setSearchInput }) {

    return (
        <form onSubmit={(event) => {
            event.preventDefault()
        }}>
            <input className="search-input" type="text" value={searchInput} placeholder="Skriv ett land..." onChange={(event) => setSearchInput(event.target.value)} />
        </form>
    )
}