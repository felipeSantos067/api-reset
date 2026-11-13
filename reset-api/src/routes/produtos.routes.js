import { Router } from 'express';
import * as produtoController from '../controllers/produtos.controller.js';

const router = Router();

function middlewareValidarProduto(req, res, next) {
  const corpo = req.body;
  if (!corpo.nome || !corpo.preco || !corpo.fornecedorId) {
    return res.status(400).json({ erro: "Preencha nome, preco e fornecedorId!" });
  }
  next();
}

router.get('/api/produtos', produtoController.listarTodos);
router.get('/api/produtos/estoque/baixo', produtoController.listarBaixoEstoque);
router.get('/api/produtos/:id', produtoController.buscarPorId);
router.post('/api/produtos', middlewareValidarProduto, produtoController.criar);

export default router;