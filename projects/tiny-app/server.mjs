import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = 4560;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const staticRoot = path.resolve(__dirname);

app.use(cors());

app.use(express.static(staticRoot));

app.get(/.*/, (req, res) => {
  res.sendFile("index.html", { root: staticRoot });
});

app.listen(port, () => {
  console.log("Server is running at http://localhost:4560...");
});
