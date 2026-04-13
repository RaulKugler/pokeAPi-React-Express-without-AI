import { useState } from "react";

import Pokemon from "./Pokemon";
import PokemonInfo from "./PokemonInfo";
import PokemonMoves from "./PokemonMoves";

export default function PokemonFinder() {
  const [pokemonData, setPokemonData] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [pokemonName, setPokemonName] = useState("");
  const [showMoveList, setShowMoveList] = useState(false);

  const fetchPokemon = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `http://localhost:3000/api/pokemon/${pokemonName.toLowerCase()}`,
      );

      if (!response.ok) {
        throw new Error("could not fetch pokemon");
      }

      const data = await response.json();

      setPokemonData(data);
    } catch (error) {
      console.log("could not find 😄", error);
    } finally {
      setIsLoading(false);
      console.log("Finished");
    }
  };

  const pokemonInfo = {
    activeName: pokemonData ? pokemonData.name : null,
    pokemonFrontImg: pokemonData
      ? pokemonData.sprites.other.showdown.front_default
      : null,
    pokemonBackImg: pokemonData
      ? pokemonData.sprites.other.showdown.back_default
      : null,
    pokemonMoves: pokemonData ? pokemonData.moves : null,
    pokemonStats: pokemonData ? pokemonData.stats : null,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchPokemon();
  };

  return (
    <>
      <main className="main-page-container">
        <h1 style={{ color: "white" }}>Search a pokemon</h1>
        <Pokemon
          submit={handleSubmit}
          pokemonName={setPokemonName}
          isLoading={isLoading}
        />
        <p className="active-pokemon-tittle" data-text="aaaaaaaaaaaaaaaa">
          {pokemonInfo.activeName}
        </p>
        <PokemonInfo pokemonInfo={pokemonInfo} />
        <button
          className="show-moves"
          onClick={() => setShowMoveList(!showMoveList)}
        >
          Show Moves
        </button>
        <div>
          {showMoveList ? (
            <PokemonMoves
              showMoveList={showMoveList}
              pokemonInfo={pokemonInfo}
            />
          ) : null}
        </div>
      </main>
    </>
  );
}
