export default function SearchForm({ searchInput, setSearchInput, onSearch }) {

    return (
        <form onSubmit={(event) => {
            event.preventDefault()
            onSearch()
        }}>
            <input className="search-input" type="text" value={searchInput} placeholder="Search for a country..." onChange={(event) => setSearchInput(event.target.value)} />
        </form>
    )
}