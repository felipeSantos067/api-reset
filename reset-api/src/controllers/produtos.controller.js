import * as produtoService from '../services/produtos.service.js';

export async function listarTodos(req, res) {
  const lista = await produtoService.listar(req.query.categoria);
  return res.json(lista);
}

export async function listarBaixoEstoque(req, res) {
  const lista = await produtoService.listarEstoqueBaixo();
  return res.json(lista);
}

export async function buscarPorId(req, res, id) {
  const encontrado = await produtoService.buscarPorId(id);
  if (!encontrado) {
    return res.status(404).json({ erro: "Produto nao encontrado!" });
  }
  return res.json(encontrado);
}

export async function criar(req, res) {
  const novoProduto = await produtoService.cadastrar(req.body);
  return res.status(201).json(novoProduto);
}
