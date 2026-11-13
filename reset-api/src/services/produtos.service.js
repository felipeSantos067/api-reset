import * as produtoModel from '../models/produtos.model.js';

export async function listar(categoria) {
  const produtos = await produtoModel.buscarTodas();
  const filtro = categoria;

  if (filtro) {
    const filtrados = [];
    for (let i = 0; i < produtos.length; i++) {
      if (produtos[i].categoria === filtro.toLowerCase()) {
        filtrados.push(produtos[i]);
      }
    }
    return filtrados;
  }

  return produtos;
}

export async function listarEstoqueBaixo() {
  const produtos = await produtoModel.buscarTodas();
  const estoqueBaixo = [];
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].estoqueAtual < produtos[i].estoqueMinimo) {
      estoqueBaixo.push(produtos[i]);
    }
  }
  return estoqueBaixo;
}

export function buscarPorId(id) {
  return produtoModel.buscarPorId(id);
}

export async function cadastrar(corpo) {
  let estoqueMinimo = 5;
  if (corpo.estoqueMinimo) {
    estoqueMinimo = Number(corpo.estoqueMinimo);
  }

  let categoria = "geral";
  if (corpo.categoria) {
    categoria = corpo.categoria.toLowerCase();
  }

  const novoProduto = {
    nome: corpo.nome,
    preco: Number(corpo.preco),
    estoqueAtual: 0,
    estoqueMinimo: estoqueMinimo,
    fornecedorId: corpo.fornecedorId,
    categoria: categoria
  };

  const id = await produtoModel.inserir(novoProduto);
  novoProduto._id = id;
  return novoProduto;
}
