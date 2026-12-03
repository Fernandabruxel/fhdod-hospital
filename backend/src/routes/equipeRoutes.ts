import { Router } from 'express';
import { EquipeController } from '../controllers/EquipeController';

const router = Router();
const controller = new EquipeController();

/**
 * @swagger
 * tags:
 *   name: Equipes e Escalas
 *   description: Gerenciamento das equipes de saúde e suas escalas de plantão
 */

/**
 * @swagger
 * /equipes:
 *   get:
 *     summary: Lista todas as equipes de saúde cadastradas
 *     tags: [Equipes e Escalas]
 *     responses:
 *       200:
 *         description: Lista de equipes retornada
 *   post:
 *     summary: Cadastra uma nova equipe vinculada a um setor
 *     tags: [Equipes e Escalas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome: { type: string, example: 'Equipe Alfa - Enfermagem' }
 *               setor_id: { type: string, example: '22222222-2222-2222-2222-222222222222' }
 *     responses:
 *       201:
 *         description: Equipe criada com sucesso
 */
router.get('/equipes', controller.listarEquipes);
router.post('/equipes', controller.criarEquipe);

/**
 * @swagger
 * /escalas:
 *   get:
 *     summary: Lista todas as escalas de trabalho
 *     tags: [Equipes e Escalas]
 *     responses:
 *       200:
 *         description: Lista de escalas retornada
 *   post:
 *     summary: Cria uma nova escala de plantão para uma equipe
 *     tags: [Equipes e Escalas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               equipe_id: { type: string, example: 'ID-da-equipe-criada' }
 *               data_plantao: { type: string, example: '2026-12-25' }
 *               turno: { type: string, example: 'manha' }
 *     responses:
 *       201:
 *         description: Escala criada com sucesso
 */
router.get('/escalas', controller.listarEscalas);
router.post('/escalas', controller.criarEscala);

export default router; 