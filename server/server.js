const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("TRADECORE API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`TRADECORE server running on port ${PORT}`);
});