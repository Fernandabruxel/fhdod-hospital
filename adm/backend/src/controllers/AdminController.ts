import type { Request, Response } from 'express';

export class AdminController {
  
  // --- GERENCIAMENTO DE PERGUNTAS ---
  async listarPerguntas(req: Request, res: Response) {
    try {
      // const perguntas = await prisma.pergunta.findMany();
      res.json({ message: "Lista de perguntas (simulada)" }); 
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar perguntas" });
    }
  }

  async criarPergunta(req: Request, res: Response) {
    const { texto, tipo } = req.body;
    try {
      // const nova = await prisma.pergunta.create({ data: { texto, tipo } });
      res.status(201).json({ message: "Pergunta criada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar pergunta" });
    }
  }

  async editarPergunta(req: Request, res: Response) {
    const { id } = req.params;
    const { texto, tipo } = req.body;
    try {
      // await prisma.pergunta.update({ where: { id }, data: { texto, tipo } });
      res.json({ message: "Pergunta atualizada com sucesso" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar pergunta" });
    }
  }

  // --- VISUALIZAÇÃO DE RESPOSTAS ---
  async listarRespostas(req: Request, res: Response) {
    try {
      // const respostas = await prisma.resposta.findMany({ include: { paciente: true } });
      res.json({ message: "Lista de respostas (simulada)" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar respostas" });
    }
  }

  // --- DADOS PARA O TELÃO (TV) ---
  async dadosTelao(req: Request, res: Response) {
    try {
      // Aqui você faria a contagem total e o cálculo do NPS
      // const total = await prisma.resposta.count();
      // const nps = calcularNPS(); // Função que você cria para a regra de negócio do NPS
      res.json({
        totalAvaliacoes: 0, // Substituir pelos dados reais
        mediaNPS: 0.0,      // Substituir pelos dados reais
        historicoRecente: [] // Últimas 5 respostas
      });
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar dados do telão" });
    }
  }
}