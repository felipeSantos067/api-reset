import * as fornecedorModel from '../models/fornecedores.model.js';

export function listarTodos() {
  return fornecedorModel.buscarTodas();
}

export async function cadastrar(nome, contato) {
  let contatoFinal = "";
  if (contato) {
    contatoFinal = contato;
  }

  const novoFornecedor = {
    nome: nome,
    contato: contatoFinal
  };

  const id = await fornecedorModel.inserir(novoFornecedor);
  novoFornecedor._id = id;
  return novoFornecedor;
}