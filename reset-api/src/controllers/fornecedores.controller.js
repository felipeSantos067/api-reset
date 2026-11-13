import * as fornecedorService from '../services/fornecedores.service.js';

export async function listar(req, res) {
  const lista = await fornecedorService.listarTodos();
  return res.json(lista);
}

export async function criar(req, res) {
  const corpo = req.body;
  if (!corpo.nome) {
    return res.status(400).json({ erro: "Nome e obrigatorio!" });
  }

  const novoFornecedor = await fornecedorService.cadastrar(corpo.nome, corpo.contato);
  return res.status(201).json(novoFornecedor);
}
