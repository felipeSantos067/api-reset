import * as vendaService from '../services/vendas.service.js';

export async function criarVenda(req, res) {
  const resultado = await vendaService.realizarVenda(req.body.itens);

  if (resultado.erro) {
    return res.status(422).json({ erro: resultado.erro });
  }

  return res.status(201).json({ msg: "Venda aprovada!", novaVenda: resultado.novaVenda });
}

export async function obterRelatorio(req, res) {
  const relatorio = await vendaService.gerarRelatorio();
  return res.json(relatorio);
}