import { fornecedores } from '../data/dados.js';

export function listarTodos() {
  return fornecedores;
}

export function cadastrar(nome, contato) {
  const novoFornecedor = {
    id: fornecedores.length + 1,
    nome: nome,
    contato: contato || ""
  };
  fornecedores.push(novoFornecedor);import { fornecedores } from '../models/fornecedores.model.js';

export function listarTodos() {
  return fornecedores;
}

export function cadastrar(nome, contato) {
  const novoFornecedor = {
    id: fornecedores.length + 1,
    nome: nome,
    contato: contato || ""
  };
  fornecedores.push(novoFornecedor);
  return novoFornecedor;
}
  return novoFornecedor;
}