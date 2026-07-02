import mongoose from "mongoose"
import dotenv from "dotenv"

const endereco = process.env.MONGO_URI;

mongoose.connect(endereco)
.then(() => {
    console.log("Conexão bem sucedida");
})
.catch((error) => {
    console.log("ERRO AO CONECTAR COM O BANCO!!!", error);
});
