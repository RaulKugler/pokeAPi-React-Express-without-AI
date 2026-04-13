export default function Pokemon({ submit, pokemonName, isLoading }) {
  return (
    <form className="pokemon-form" onSubmit={submit}>
      <div className="input-container">
        <input
          className="search-input"
          placeholder="search pokemon here"
          type="text"
          onChange={(e) => {
            e.preventDefault();
            pokemonName(e.currentTarget.value);
          }}
        />
        <button
          type="submit"
          className={isLoading ? "disabledButton" : "search-pokemon-button"}
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Search"}
        </button>
      </div>
    </form>
  );
}
