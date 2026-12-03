import { Router } from 'express';
import { SetorController } from '../controllers/SetorController';

const router = Router();
const controller = new SetorController();

/**
 * @swagger
 * tags:
 *   name: Setores
 *   description: Gerenciamento dos setores do hospital
 */

/**
 * @swagger
 * /setores:
 *   get:
 *     summary: Retorna a lista de todos os setores
 *     tags: [Setores]
 *     responses:
 *       200:
 *         description: Lista de setores retornada com sucesso
 *   post:
 *     summary: Cria um novo setor
 *     tags: [Setores]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome: { type: string, example: 'Farmácia' }
 *               descricao: { type: string, example: 'Dispensação de medicamentos' }
 *     responses:
 *       201:
 *         description: Setor criado com sucesso
 */
router.get('/', controller.listar);
router.post('/', controller.criar);

/**
 * @swagger
 * /setores/{id}:
 *   put:
 *     summary: Atualiza um setor existente
 *     tags: [Setores]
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
 *               nome: { type: string, example: 'Farmácia Central' }
 *               descricao: { type: string, example: 'Dispensação de medicamentos e curativos' }
 *     responses:
 *       200:
 *         description: Setor atualizado
 *   delete:
 *     summary: Deleta um setor
 *     tags: [Setores]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Setor deletado
 */
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.deletar);

export default router; 