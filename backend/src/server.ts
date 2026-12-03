import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import rotasAvaliacao from './routes/avaliacaoRoutes';
import adminRoutes from './routes/adminRoutes';
import setorRoutes from './routes/setorRoutes'; 
import equipeRoutes from './routes/equipeRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'FHDOD - Documentação da API'
}));

app.use('/api/avaliacoes', rotasAvaliacao);
app.use('/api/admin', adminRoutes);
app.use('/api/setores', setorRoutes);
app.use('/api', equipeRoutes); 

app.listen(3333, () => {
  console.log(' Servidor FHDOD rodando na porta 3333');
  console.log(' Swagger disponível em http://localhost:3333/api-docs');
});