const supabase = require('../config/database');
const bcrypt = require('bcryptjs');

class Usuario {
  constructor(data) {
    this.id = data.id;
    this.nome = data.nome;
    this.endereco = data.endereco;
    this.email = data.email;
    this.senha = data.senha;
    this.cpf = data.cpf;
    this.telefone = data.telefone;
    this.created_at = data.created_at;
    this.deleted_by = data.deleted_by;
    this.deleted_at = data.deleted_at;
    this.active = data.active;
  }

  // Criar usuário
  static async create(usuarioData) {
    try {
      // Hash da senha
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(usuarioData.senha, saltRounds);

      const { data, error } = await supabase
        .from('usuarios')
        .insert([
          {
            nome: usuarioData.nome,
            endereco: usuarioData.endereco,
            email: usuarioData.email,
            senha: hashedPassword,
            cpf: usuarioData.cpf,
            telefone: usuarioData.telefone,
            active: true
          }
        ])
        .select()
        .single();

      if (error) throw error;
      return new Usuario(data);
    } catch (error) {
      throw new Error(`Erro ao criar usuário: ${error.message}`);
    }
  }

  // Buscar usuário por ID (sem soft delete)
  static async findById(id) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário: ${error.message}`);
    }
  }

  // Buscar usuário ativo por ID
  static async findActiveById(id) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', id)
        .eq('active', true)
        .is('deleted_at', null)
        .single();

      if (error) throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário ativo: ${error.message}`);
    }
  }

  // Buscar usuário por email (para login)
  static async findByEmail(email) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .eq('active', true)
        .is('deleted_at', null)
        .single();

      if (error) throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário por email: ${error.message}`);
    }
  }

  // Listar todos os usuários ativos
  static async findAll() {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('active', true)
        .is('deleted_at', null)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(usuario => new Usuario(usuario));
    } catch (error) {
      throw new Error(`Erro ao listar usuários: ${error.message}`);
    }
  }

  // Atualizar usuário
  async update(updateData) {
    try {
      const updateFields = {};
      
      if (updateData.nome) updateFields.nome = updateData.nome;
      if (updateData.endereco !== undefined) updateFields.endereco = updateData.endereco;
      if (updateData.email) updateFields.email = updateData.email;
      if (updateData.telefone !== undefined) updateFields.telefone = updateData.telefone;
      
      // Se a senha for fornecida, fazer hash
      if (updateData.senha) {
        const saltRounds = 10;
        updateFields.senha = await bcrypt.hash(updateData.senha, saltRounds);
      }

      const { data, error } = await supabase
        .from('usuarios')
        .update(updateFields)
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;
      
      // Atualizar propriedades da instância
      Object.assign(this, data);
      return this;
    } catch (error) {
      throw new Error(`Erro ao atualizar usuário: ${error.message}`);
    }
  }

  // Soft delete
  async softDelete(deletedBy) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .update({
          active: false,
          deleted_at: new Date().toISOString(),
          deleted_by: deletedBy
        })
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;
      
      // Atualizar propriedades da instância
      this.active = false;
      this.deleted_at = data.deleted_at;
      this.deleted_by = data.deleted_by;
      
      return this;
    } catch (error) {
      throw new Error(`Erro ao deletar usuário: ${error.message}`);
    }
  }

  // Restaurar usuário (reverter soft delete)
  async restore() {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .update({
          active: true,
          deleted_at: null,
          deleted_by: null
        })
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;
      
      // Atualizar propriedades da instância
      this.active = true;
      this.deleted_at = null;
      this.deleted_by = null;
      
      return this;
    } catch (error) {
      throw new Error(`Erro ao restaurar usuário: ${error.message}`);
    }
  }

  // Verificar senha
  async checkPassword(password) {
    return await bcrypt.compare(password, this.senha);
  }

  // Converter para JSON (sem senha)
  toJSON() {
    const { senha, ...usuarioSemSenha } = this;
    return usuarioSemSenha;
  }
}

module.exports = Usuario;
