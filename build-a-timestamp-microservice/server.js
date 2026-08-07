import express from "express";
import cors from "cors";


const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

// Do not change code above this line
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.get("/api/:date", (req, res) => {
  const date = req.params.date;

  const parsedDate = /^\d+$/.test(date)
    ? new Date(Number(date))
    : new Date(date);

  if (isNaN(parsedDate.getTime())) {
    return res.json({
      error: "Invalid Date"
    });
  }

  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString()
  });
});

app.get("/api/", (req, res) => {
  const now = new Date();

  res.json({
    unix: now.getTime(),
    utc: now.toUTCString()
  });
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
