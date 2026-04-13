export default function PokemonInfo({ pokemonInfo }) {
  return (
    <div className="searched-pokemon-container">
      <ol>
        {pokemonInfo.pokemonStats
          ? pokemonInfo.pokemonStats.map((stats, id) => {
              return (
                <div className="stat-container">
                  <li key={id}>{stats.stat.name}</li>
                  <p>{stats.base_stat}</p>
                </div>
              );
            })
          : null}
      </ol>
      <div className="pokemon-sprite-container">
        <img
          className="pokemon-sprite"
          src={pokemonInfo.pokemonFrontImg}
          alt="pokemon-sprite"
          style={pokemonInfo.pokemonFrontImg ? {} : { display: "none" }}
        />
        <img
          className="pokemon-sprite"
          src={pokemonInfo.pokemonBackImg}
          alt="pokemon-sprite"
          style={pokemonInfo.pokemonBackImg ? {} : { display: "none" }}
        />
      </div>
    </div>
  );
}
