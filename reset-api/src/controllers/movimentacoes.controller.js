import * as movimentacaoService from '../services/movimentacoes.service.js';

export async function entradaEstoque(req, res) {
  const corpo = req.body;
  if (!corpo.produtoId || !corpo.quantidade || corpo.quantidade <= 0) {
    return res.status(400).json({ erro: "Mande o produtoId e uma quantidade valida!" });
  }

  const produto = await movimentacaoService.darEntrada(corpo.produtoId, corpo.quantidade);

  if (!produto) {
    return res.status(404).json({ erro: "Produto nao existe!" });
  }

  return res.status(201).json({ msg: "Estoque updated!", produto });
}