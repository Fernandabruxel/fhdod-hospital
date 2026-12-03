import { Router } from 'express';
import { AvaliacaoController } from '../controllers/avaliacaoController';

const router = Router();
const controller = new AvaliacaoController();

/**
 * @swagger
 * tags:
 *   name: Avaliações
 *   description: Gerenciamento das avaliações de experiência do paciente
 */

/**
 * @swagger
 * /avaliacoes:
 *   post:
 *     summary: Cria uma nova avaliação
 *     tags: [Avaliações]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               data_atendimento: { type: string, example: '2026-12-03' }
 *               turno: { type: string, example: 'manha' }
 *               quem_responde: { type: string, example: 'paciente' }
 *               tipo_atendimento: { type: string, example: 'sus' }
 *               nota_recepcao: { type: number, example: 5 }
 *               nota_tempo_espera: { type: number, example: 4 }
 *               nota_clareza_info: { type: number, example: 5 }
 *               nota_enfermagem: { type: number, example: 5 }
 *               nota_medico: { type: number, example: 5 }
 *               nota_estrutura: { type: number, example: 4 }
 *               nota_limpeza: { type: number, example: 5 }
 *               nota_nps: { type: number, example: 9 }
 *               ponto_positivo: { type: string, example: 'Atendimento excelente' }
 *               ponto_melhorar: { type: string, example: 'Demora na recepção' }
 *               tipo_manifestacao: { type: string, example: 'pesquisa' }
 *     responses:
 *       201:
 *         description: Avaliação registrada com sucesso
 *   get:
 *     summary: Lista todas as avaliações
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Lista de avaliações retornada
 */
router.post('/', controller.criar);
router.get('/', controller.listar);

/**
 * @swagger
 * /avaliacoes/dashboard:
 *   get:
 *     summary: Retorna os dados gerais do dashboard
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Dados carregados com sucesso
 */
router.get('/dashboard', controller.dashboard);

/**
 * @swagger
 * /avaliacoes/recentes:
 *   get:
 *     summary: Retorna as 5 avaliações mais recentes
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Avaliações recentes retornadas
 */
router.get('/recentes', controller.recentes);

/**
 * @swagger
 * /avaliacoes/estatisticas/turnos:
 *   get:
 *     summary: Retorna a média do NPS por turno
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Estatísticas por turno retornadas
 */
router.get('/estatisticas/turnos', controller.estatisticasPorTurno);

/**
 * @swagger
 * /avaliacoes/estatisticas/setores:
 *   get:
 *     summary: Retorna a média do NPS por setor
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Estatísticas por setor retornadas
 */
router.get('/estatisticas/setores', controller.estatisticasPorSetor);

/**
 * @swagger
 * /avaliacoes/relatorio/hoje:
 *   get:
 *     summary: Retorna o resumo das avaliações do dia atual
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Resumo diário retornado
 */
router.get('/relatorio/hoje', controller.relatorioHoje);

/**
 * @swagger
 * /avaliacoes/exportar/csv:
 *   get:
 *     summary: Exporta todas as avaliações em formato CSV
 *     tags: [Avaliações]
 *     responses:
 *       200:
 *         description: Arquivo CSV gerado com sucesso
 */
router.get('/exportar/csv', controller.exportarCSV);

/**
 * @swagger
 * /avaliacoes/{protocolo}:
 *   get:
 *     summary: Busca uma avaliação pelo número de protocolo
 *     tags: [Avaliações]
 *     parameters:
 *       - in: path
 *         name: protocolo
 *         required: true
 *         schema:
 *           type: string
 *         description: Protocolo gerado (ex AV-2026-00001)
 *     responses:
 *       200:
 *         description: Avaliação encontrada
 */
router.get('/:protocolo', controller.buscarPorProtocolo);

/**
 * @swagger
 * /avaliacoes/{id}:
 *   delete:
 *     summary: Deleta uma avaliação pelo ID
 *     tags: [Avaliações]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Avaliação deletada com sucesso
 */
router.delete('/:id', controller.deletar);

/**
 * @swagger
 * /avaliacoes/{id}/responder:
 *   put:
 *     summary: Registra a resposta da ouvidoria em uma avaliação
 *     tags: [Avaliações]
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
 *               resposta_ouvidoria: { type: string, example: 'Entramos em contato com o paciente.' }
 *     responses:
 *       200:
 *         description: Resposta registrada com sucesso
 */
router.put('/:id/responder', controller.responderOuvidoria);

export default router; 