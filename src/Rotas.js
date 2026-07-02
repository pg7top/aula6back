import express from "express"

const rotas = express.Router();

//retornar todos os produtos
rotas.get("/produtos", async function (req, res){
    resposta.sendStatus(200)
});

//restorna especifico
rotas.get("/produto/:codigo", async function (req, res){
    resposta.sendStatus(200)
});

//retorna em promoção
rotas.get("/promocao", async (req, res) => {
    resposta.sendStatus(200)
});

//salva um produto
rotas.post("/catalogar", async function (req, res){
    resposta.sendStatus(201)
})

//rota inexistente
rotas.use((req, res) => {
    resposta.sendStatus(404).json({mensagem:"rota inexistente"})
});

export default rotas;