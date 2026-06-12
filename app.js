const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const posts = require("./posts.json");

// HOME (opcional)
app.get("/", (req, res) => {
    res.render("index", { posts });
});

const verses = require("./data/hanuman_chalisa.json");

app.get("/chalisa", (req, res) => {
    res.render("chalisa", { verses });
});

// LISTA DE POSTS
app.get("/blog", (req, res) => {
    res.render("posts", { posts });
});

// POST INDIVIDUAL
app.get("/post/:id", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) return res.status(404).send("Post no encontrado");

    res.render("post", { post });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
});

