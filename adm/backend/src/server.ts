import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: "API Administrativa rodando com sucesso!" });
});

const PORT = 3334;
app.listen(PORT, () => {
  console.log(`✅ Servidor ADM rodando na porta ${PORT}`);
});