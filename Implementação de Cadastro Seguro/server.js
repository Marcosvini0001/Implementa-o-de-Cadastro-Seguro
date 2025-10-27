import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import * as userModel from './models/userModel.js';

const app = express();

app.use(express.json());

const pastaUploads = path.resolve('uploads');

if (!fs.existsSync(pastaUploads)) {
  fs.mkdirSync(pastaUploads);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, pastaUploads);
  },
  filename: (req, file, cb) => {
    const nomeFinal = Date.now() + '-' + file.originalname;
    cb(null, nomeFinal);
  }
});

const upload = multer({ storage });

app.post('/upload', upload.array('meusArquivos'), (req, res) => {
  console.log('Arquivos recebidos:', req.files);
  res.json({ mensagem: 'Arquivos recebidos com sucesso!' });
});

app.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ mensagem: 'username, email e password são obrigatórios.' });
    }

    const existe = userModel.findByUsername(username);
    if (existe) {
      return res.status(400).json({ mensagem: 'Nome de usuário já existe.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const novo = userModel.addUser({ username, email, passwordHash });

    return res.status(201).json({ mensagem: 'Usuário criado com sucesso.', userId: novo.id });
  } catch (err) {
    console.error('Erro em /register', err);
    return res.status(500).json({ mensagem: 'Erro interno.' });
  }
});

app.get('/', (req, res) => {
  res.send('Servidor de upload rodando!');
});

app.listen(3000, () => {
  console.log('🚀 Servidor rodando em http://localhost:3000');
});
