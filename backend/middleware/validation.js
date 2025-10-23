const Joi = require('joi');

// Validação para criação de usuário
const createUserSchema = Joi.object({
  nome: Joi.string().min(2).max(100).required().messages({
    'string.min': 'Nome deve ter pelo menos 2 caracteres',
    'string.max': 'Nome deve ter no máximo 100 caracteres',
    'any.required': 'Nome é obrigatório'
  }),
  email: Joi.string().email().max(150).required().messages({
    'string.email': 'Email deve ter um formato válido',
    'string.max': 'Email deve ter no máximo 150 caracteres',
    'any.required': 'Email é obrigatório'
  }),
  senha: Joi.string().min(6).max(50).required().messages({
    'string.min': 'Senha deve ter pelo menos 6 caracteres',
    'string.max': 'Senha deve ter no máximo 50 caracteres',
    'any.required': 'Senha é obrigatória'
  }),
  cpf: Joi.string().length(11).pattern(/^\d{11}$/).required().messages({
    'string.length': 'CPF deve ter exatamente 11 dígitos',
    'string.pattern.base': 'CPF deve conter apenas números',
    'any.required': 'CPF é obrigatório'
  }),
  endereco: Joi.string().max(255).optional().allow('').messages({
    'string.max': 'Endereço deve ter no máximo 255 caracteres'
  }),
  telefone: Joi.string().max(20).optional().allow('').messages({
    'string.max': 'Telefone deve ter no máximo 20 caracteres'
  })
});

// Validação para atualização de usuário
const updateUserSchema = Joi.object({
  nome: Joi.string().min(2).max(100).optional().messages({
    'string.min': 'Nome deve ter pelo menos 2 caracteres',
    'string.max': 'Nome deve ter no máximo 100 caracteres'
  }),
  email: Joi.string().email().max(150).optional().messages({
    'string.email': 'Email deve ter um formato válido',
    'string.max': 'Email deve ter no máximo 150 caracteres'
  }),
  endereco: Joi.string().max(255).optional().allow('').messages({
    'string.max': 'Endereço deve ter no máximo 255 caracteres'
  }),
  telefone: Joi.string().max(20).optional().allow('').messages({
    'string.max': 'Telefone deve ter no máximo 20 caracteres'
  })
}).min(1).messages({
  'object.min': 'Pelo menos um campo deve ser fornecido para atualização'
});

// Validação para login
const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Email deve ter um formato válido',
    'any.required': 'Email é obrigatório'
  }),
  senha: Joi.string().required().messages({
    'any.required': 'Senha é obrigatória'
  })
});

// Middleware de validação genérico
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path[0],
        message: detail.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Dados inválidos',
        errors
      });
    }
    
    req.validatedData = value;
    next();
  };
};

module.exports = {
  validateCreateUser: validate(createUserSchema),
  validateUpdateUser: validate(updateUserSchema),
  validateLogin: validate(loginSchema)
};
