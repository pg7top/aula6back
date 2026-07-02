import express from "express"
import cors from "cors"
import Rotas from "./Rotas.js";
import "./database/Conexao.js"

const servidor = express();

servidor.use(cors());
servidor.use(express.json());
servidor.use(Rotas); 2

servidor.listen(400, function () {
    console.log("Servidor rodando na porta 4000")
    console.log("Acesse: http://localhost:4000")
})

