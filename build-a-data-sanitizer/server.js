import express from 'express';
import { inputCleaner, inputValidator } from './middleware.js';

const app = express();
app.get('/', (req,res)=>{
    res.redirect("/form");
});

app.use(express.static('public'));
app.get("/form", (req, res) => {
  res.sendFile("index.html", { root: "public" });
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post('/submit', inputCleaner, inputValidator, (req, res)=>{
    res.json({
        "username": req.body.username,
        "comment": req.body.comment
    })
})

app.listen("3000", ()=> console.log("Server is running"));