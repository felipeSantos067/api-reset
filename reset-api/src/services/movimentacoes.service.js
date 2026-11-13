import * as produtoModel from '../models/produtos.model.js';
import * as movimentacaoModel from '../models/movimentacoes.model.js';

export async function darEntrada(produtoId, quantidade) {
  const produto = await produtoModel.buscarPorId(produtoId);

  if (!produto) {
    return null;
  }

  const novoEstoque = produto.estoqueAtual + parseInt(quantidade);
  await produtoModel.atualizar(produtoId, { estoqueAtual: novoEstoque });
  produto.estoqueAtual = novoEstoque;

  await movimentacaoModel.inserir({
    produtoId: produtoId,
    tipo: "ENTRADA",
    quantidade: parseInt(quantidade)
  });

  return produto;
}