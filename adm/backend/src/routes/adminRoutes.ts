import { Router } from 'express';
import { AdminController } from '../controllers/AdminController.js'; 

const router = Router();
const adminController = new AdminController();

// Rotas de Perguntas
router.get('/perguntas', adminController.listarPerguntas);
router.post('/perguntas', adminController.criarPergunta);
router.put('/perguntas/:id', adminController.editarPergunta);

// Rotas de Respostas
router.get('/respostas', adminController.listarRespostas);

// Rota do Telão (pode ser pública para facilitar a TV acessar)
router.get('/telao', adminController.dadosTelao);

export default router;