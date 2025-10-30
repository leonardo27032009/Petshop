const express = require('express');

const app = express();

app.use(express.json());

app.listen(3000);

let cadastros = [];

app.get("/pets", (req, res) =>{
    res.json({
        cadastros
    })
})

app.post("/adicionar-pets", (req, res) =>{
    const nome = req.body.nome;
    const especie = req.body.especie;
    const idade = req.body.idade;

    cadastros.push(
        {
            nome,
            especie,
            idade
        }
            
    )

    res.json({
        msg:"Pet cadastrado"
    })
})