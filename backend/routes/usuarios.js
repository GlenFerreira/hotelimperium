const express = require('express');
const User = require('../models/User');
const { validateCreateUser, validateUpdateUser, validateLogin } = require('../middleware/validation');
const { loginLimiter } = require('../middleware/security');

const router = express.Router();

// POST /api/usuarios - Criar usuário
router.post('/', validateCreateUser, async (req, res) => {
  try {
    const user = await User.create(req.validatedData);
    
    res.status(201).json({
      success: true,
      message: 'Usuário criado com sucesso',
      data: user.toJSON()
    });
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    
    if (error.message === 'Email já cadastrado' || error.message === 'CPF já cadastrado') {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// GET /api/usuarios - Listar usuários
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll();
    
    res.json({
      success: true,
      message: 'Usuários listados com sucesso',
      data: users.map(user => user.toJSON())
    });
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// GET /api/usuarios/:id - Buscar usuário por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID deve ser um número válido'
      });
    }
    
    const user = await User.findById(parseInt(id));
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }
    
    res.json({
      success: true,
      message: 'Usuário encontrado',
      data: user.toJSON()
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// PUT /api/usuarios/:id - Atualizar usuário
router.put('/:id', validateUpdateUser, async (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID deve ser um número válido'
      });
    }
    
    const user = await User.findById(parseInt(id));
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }
    
    await user.update(req.validatedData);
    
    res.json({
      success: true,
      message: 'Usuário atualizado com sucesso',
      data: user.toJSON()
    });
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    
    if (error.message === 'Email já cadastrado') {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// DELETE /api/usuarios/:id - Soft delete
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID deve ser um número válido'
      });
    }
    
    const user = await User.findById(parseInt(id));
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }
    
    await user.softDelete('Sistema');
    
    res.json({
      success: true,
      message: 'Usuário excluído com sucesso'
    });
  } catch (error) {
    console.error('Erro ao excluir usuário:', error);
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// PATCH /api/usuarios/:id/restore - Restaurar usuário
router.patch('/:id/restore', async (req, res) => {
  try {
    const { id } = req.params;
    
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID deve ser um número válido'
      });
    }
    
    const user = await User.findById(parseInt(id));
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Usuário não encontrado'
      });
    }
    
    if (user.active) {
      return res.status(400).json({
        success: false,
        message: 'Usuário já está ativo'
      });
    }
    
    await user.restore();
    
    res.json({
      success: true,
      message: 'Usuário restaurado com sucesso',
      data: user.toJSON()
    });
  } catch (error) {
    console.error('Erro ao restaurar usuário:', error);
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

// POST /api/usuarios/login - Login
router.post('/login', loginLimiter, validateLogin, async (req, res) => {
  try {
    const { email, senha } = req.validatedData;
    
    const user = await User.findByEmail(email);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha inválidos'
      });
    }
    
    const isPasswordValid = await user.checkPassword(senha);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou senha inválidos'
      });
    }
    
    res.json({
      success: true,
      message: 'Login realizado com sucesso',
      data: user.toJSON()
    });
  } catch (error) {
    console.error('Erro no login:', error);
    
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
});

module.exports = router;
