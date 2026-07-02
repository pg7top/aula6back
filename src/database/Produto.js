import mongoose from "mongoose"
import dotenv from "dotenv"

const EsquemaProduto = new mongoose.Schema({
    codigo: String,
    marca: String,
    modelo: String,
    preco: Number,
    descricao: String,
    imagens: String,
    categoria:[String],
    promocao: Boolean,
}, {versionKey: false});

const Produto = mongoose.model('produto', EsquemaProduto)
export default Produto;