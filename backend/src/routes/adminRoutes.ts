import { Router } from 'express';
import { AdminController } from '../controllers/AdminController';

const router = Router();
const controller = new AdminController();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Gerenciamento Administrativo e Telão
 */

/**
 * @swagger
 * /admin/perguntas:
 *   get:
 *     summary: Lista todas as perguntas cadastradas
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: Lista de perguntas retornada
 *   post:
 *     summary: Cria uma nova pergunta para a pesquisa
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               texto: { type: string, example: 'Como foi o atendimento na recepção?' }
 *               tipo: { type: string, example: 'NPS' }
 *     responses:
 *       201:
 *         description: Pergunta criada com sucesso
 */
router.get('/perguntas', controller.listarPerguntas);
router.post('/perguntas', controller.criarPergunta);

/**
 * @swagger
 * /admin/perguntas/{id}:
 *   put:
 *     summary: Atualiza uma pergunta existente
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               texto: { type: string, example: 'Como foi o atendimento médico?' }
 *               tipo: { type: string, example: 'NPS' }
 *     responses:
 *       200:
 *         description: Pergunta atualizada
 *   delete:
 *     summary: Deleta uma pergunta
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Pergunta deletada com sucesso
 */
router.put('/perguntas/:id', controller.editarPergunta);
router.delete('/perguntas/:id', controller.deletarPergunta);

/**
 * @swagger
 * /admin/telao:
 *   get:
 *     summary: Retorna dados em tempo real para o Telão do hospital
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: Dados do telão carregados com sucesso
 */
router.get('/telao', controller.dadosTelao);

/**
 * @swagger
 * /admin/usuarios:
 *   get:
 *     summary: Lista todos os administradores do sistema
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: Lista de administradores retornada
 */
router.get('/usuarios', controller.listarAdmins);
/**
 * @swagger
 * /admin/login:
 *   post:
 *     summary: Realiza o login do administrador
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string, example: 'admin@fhdod.com' }
 *               senha: { type: string, example: '123456' }
 *     responses:
 *       200:
 *         description: Login realizado com sucesso
 *       401:
 *         description: Credenciais inválidas
 */
router.post('/login', controller.login);

/**
 * @swagger
 * /admin/cadastro:
 *   post:
 *     summary: Cadastra um novo administrador
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome: { type: string, example: 'João Silva' }
 *               email: { type: string, example: 'joao@fhdod.com' }
 *               senha: { type: string, example: '123456' }
 *     responses:
 *       201:
 *         description: Administrador criado com sucesso
 */
router.post('/cadastro', controller.cadastrarAdmin);

export default router; 