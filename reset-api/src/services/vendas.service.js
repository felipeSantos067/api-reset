import * as produtoModel from '../models/produtos.model.js';
import * as vendaModel from '../models/vendas.model.js';

export async function realizarVenda(listaVenda) {
  const itensVendidos = [];
  let totalDinheiro = 0;

  for (let i = 0; i < listaVenda.length; i++) {
    const item = listaVenda[i];
    const produto = await produtoModel.buscarPorId(item.produtoId);

    if (!produto) {
      return { erro: "O produto ID " + item.produtoId + " nao existe!" };
    }

    if (produto.estoqueAtual < item.quantidade) {
      return { erro: "Estoque insuficiente para: " + produto.nome };
    }

    const novoEstoque = produto.estoqueAtual - item.quantidade;
    await produtoModel.atualizar(item.produtoId, { estoqueAtual: novoEstoque });

    totalDinheiro += produto.preco * item.quantidade;

    itensVendidos.push({
      produtoId: item.produtoId,
      nome: produto.nome,
      quantidade: item.quantidade,
      preco: produto.preco
    });
  }

  const novaVenda = {
    data: new Date(),
    valorTotal: totalDinheiro,
    itens: itensVendidos
  };

  const id = await vendaModel.inserir(novaVenda);
  novaVenda._id = id;

  return { novaVenda };
}

export async function gerarRelatorio() {
  const vendas = await vendaModel.buscarTodas();
  const quantidadeVendas = vendas.length;
  let faturamento = 0;

  for (let i = 0; i < vendas.length; i++) {
    faturamento += vendas[i].valorTotal;
  }

  let ticketMedio = 0;
  if (quantidadeVendas > 0) {
    ticketMedio = faturamento / quantidadeVendas;
  }

  return {
    totalFaturado: faturamento,
    quantidadeVendas: quantidadeVendas,
    ticketMedio: ticketMedio
  };
}