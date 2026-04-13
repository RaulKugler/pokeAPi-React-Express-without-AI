export default function PokemonMoves({ showMoveList, pokemonInfo }) {
  return (
    <main className="move-list-container">
      {showMoveList ? (
        <ul className="move-list-ul">
          {pokemonInfo.pokemonMoves
            ? pokemonInfo.pokemonMoves.map((moves, i) => {
                const moveList = moves.move.name;
                return (
                  <li className="move-list-li" key={i}>
                    {`${i + 1}: ${moveList.replace(/-/g, " ")}`}
                  </li>
                );
              })
            : null}
        </ul>
      ) : null}
    </main>
  );
}
