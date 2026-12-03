import { Request, Response } from 'express';
import { pool } from '../config/db';
import { v4 as uuidv4 } from 'uuid';

export class EquipeController {
  // --- EQUIPES ---
  async listarEquipes(req: Request, res: Response) {
    try {
      const [equipes]: any = await pool.query(`
        SELECT e.id, e.nome, s.nome as setor_nome 
        FROM equipes e 
        JOIN setores s ON e.setor_id = s.id
      `);
      return res.json(equipes);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao listar equipes' });
    }
  }

  async criarEquipe(req: Request, res: Response) {
    try {
      const { nome, setor_id } = req.body;
      const id = uuidv4();
      await pool.query('INSERT INTO equipes (id, nome, setor_id) VALUES (?, ?, ?)', [id, nome, setor_id]);
      return res.status(201).json({ message: 'Equipe criada com sucesso!', id });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao criar equipe' });
    }
  }

  // --- ESCALAS ---
  async listarEscalas(req: Request, res: Response) {
    try {
      const [escalas]: any = await pool.query(`
        SELECT esc.id, esc.data_plantao, esc.turno, eq.nome as equipe_nome 
        FROM escalas esc 
        JOIN equipes eq ON esc.equipe_id = eq.id 
        ORDER BY esc.data_plantao DESC
      `);
      return res.json(escalas);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao listar escalas' });
    }
  }

  async criarEscala(req: Request, res: Response) {
    try {
      const { equipe_id, data_plantao, turno } = req.body;
      const id = uuidv4();
      await pool.query('INSERT INTO escalas (id, equipe_id, data_plantao, turno) VALUES (?, ?, ?, ?)', [id, equipe_id, data_plantao, turno]);
      return res.status(201).json({ message: 'Escala criada com sucesso!', id });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao criar escala' });
    }
  }
} 