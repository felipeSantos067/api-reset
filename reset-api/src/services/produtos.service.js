import { produtos } from '../models/produtos.model.js';

export function listar(categoria) {
  const filtro = categoria;

  if (filtro) {
    const filtrados = [];
    for (let i = 0; i < produtos.length; i++) {
      if (produtos[i].categoria === filtro) {
        filtrados.push(produtos[i]);
      }
    }
    return filtrados;
  }

  return produtos;
}

export function listarEstoqueBaixo() {
  const estoqueBaixo = [];
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].estoqueAtual < produtos[i].estoqueMinimo) {
      estoqueBaixo.push(produtos[i]);
    }
  }
  return estoqueBaixo;
}

export function buscarPorId(id) {
  const idProcurado = id;
  let encontrado = null;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      encontrado = produtos[i];
    }
  }

  return encontrado;
}

export function cadastrar(corpo) {
  let categoriaDefinida = "";
  if (corpo.categoria) {
    categoriaDefinida = corpo.categoria;
  } else {
    categoriaDefinida = "geral";
  }

  let estoqueMinimoDefinido = 5;
  if (corpo.estoqueMinimo) {
    estoqueMinimoDefinido = Number(corpo.estoqueMinimo);
  } else {
    estoqueMinimoDefinido = 5;
  }

  const novoProduto = {
    id: produtos.length + 1,
    nome: corpo.nome,
    preco: Number(corpo.preco),
    estoqueAtual: 0,
    estoqueMinimo: estoqueMinimoDefinido,
    fornecedorId: Number(corpo.fornecedorId),
    categoria: categoriaDefinida
  };

  produtos.push(novoProduto);
  return novoProduto;
}
