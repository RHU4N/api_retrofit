const express = require('express'); 
const router = express.Router(); 
// Importa o Model 
const Funcionario = require('../models/Funcionario'); 
const Estudante = require('../models/Estudante');
 
// Buscar todos (GET /estudantes) 
router.get('/', async (req, res) => { 
  const lista = await Estudante.findAll({ order: [['id_estudante', 'DESC']] 
}); 
  res.status(200).json(lista); 
}); 
 
// Cadastrar (POST /estudantes) 
router.post('/', async (req, res) => { 
  const { nome, email, senha, turma } = req.body; 
  await Estudante.create({ nome, email, senha, turma }); 
  res.status(200).json({ message: 'Cadastrado com sucesso' }); 
}); 
 
// Buscar por id (GET /estudantes/:id) 
router.get('/:id', async (req, res) => { 
  const item = await Estudante.findByPk(req.params.id); 
  res.status(200).json(item); 
}); 
 
// Deletar (DELETE /estudantes/:id) 
router.delete('/:id', async (req, res) => { 
  await Estudante.destroy({ 
    where: { id_estudante: req.params.id } 
  }); 
  res.status(200).json({ message: 'Excluído com sucesso' }); 
}); 
 
// Atualizar (PUT /estudantes/:id) 
router.put('/:id', async (req, res) => { 
  const { nome, email, senha, turma } = req.body; 
  await Estudante.update( 
    { nome, email, senha, turma }, 
    { where: { id_estudante: req.params.id } } 
  ); 
  res.status(200).json({ message: 'Atualizado com sucesso' }); 
}); 
 
module.exports = router; 