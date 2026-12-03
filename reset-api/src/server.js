import 'dotenv/config';
import app from './app.js';
import { conectar } from './src/config/database.js';

const PORT = process.env.PORT || 3000;

conectar()
  .then(() => {
    console.log('Conectado ao MongoDB com sucesso!');
    app.listen(PORT, () => {
      console.log('Servidor ligado na porta ' + PORT);
    });
  })
  .catch((erro) => {
    console.error('Erro ao conectar no MongoDB:', erro);
    process.exit(1);
  });