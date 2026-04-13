import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173", // React's default port
  }),
);

app.get("/api/pokemon/:name", async (req, res) => {
  try {
    const pokemonName = req.params.name.toLowerCase();

    const response = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
    );

    res.send(response.data);
  } catch (error) {
    console.error("error fetching", error);
  }
});

app.listen(3000, () => {
  console.log(`Server is running on port 3000 😄😏`);
});
