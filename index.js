import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://dog.ceo/api";

app.use(express.urlencoded({ extended: true }));

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const getBreeds = async () => {
  const response = await axios.get(`${API_URL}/breeds/list/all`);
  return response.data.message;
};

app.get("/", async (req, res) => {
  try {
    const breeds = await getBreeds();

    const selectedBreed = req.query.breed || null;
    let randomImage = null;

    if (selectedBreed) {
      const response = await axios.get(
        `${API_URL}/breed/${selectedBreed}/images/random`,
      );
      randomImage = response.data.message;
    }

    res.render("index.ejs", {
      breeds,
      capitalize,
      selectedBreed,
      randomImage,
    });
  } catch (err) {
    console.log(err);
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
