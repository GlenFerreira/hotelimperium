const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');

class User {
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

  // Criar novo usuário
  static async create(userData) {
    try {
      // Verificar se email já existe
      const { data: existingEmail } = await supabase
        .from('usuarios')
        .select('id')
        .eq('email', userData.email)
        .eq('active', true)
        .single();

      if (existingEmail) {
        throw new Error('Email já cadastrado');
      }

      // Verificar se CPF já existe
      const { data: existingCpf } = await supabase
        .from('usuarios')
        .select('id')
        .eq('cpf', userData.cpf)
        .eq('active', true)
        .single();

      if (existingCpf) {
        throw new Error('CPF já cadastrado');
      }

      // Hash da senha
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(userData.senha, saltRounds);

      // Dados para inserção
      const insertData = {
        nome: userData.nome,
        email: userData.email,
        senha: hashedPassword,
        cpf: userData.cpf,
        endereco: userData.endereco || null,
        telefone: userData.telefone || null,
        active: true
      };

      const { data, error } = await supabase
        .from('usuarios')
        .insert(insertData)
        .select()
        .single();

      if (error) throw error;

      return new User(data);
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuário por ID
  static async findById(id) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('id', id)
        .eq('active', true)
        .single();

      if (error) throw error;
      if (!data) return null;

      return new User(data);
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuário por email
  static async findByEmail(email) {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .eq('active', true)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      if (!data) return null;

      return new User(data);
    } catch (error) {
      throw error;
    }
  }

  // Listar todos os usuários ativos
  static async findAll() {
    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data.map(user => new User(user));
    } catch (error) {
      throw error;
    }
  }

  // Atualizar usuário
  async update(updateData) {
    try {
      // Se email está sendo atualizado, verificar se já existe
      if (updateData.email && updateData.email !== this.email) {
        const { data: existingEmail } = await supabase
          .from('usuarios')
          .select('id')
          .eq('email', updateData.email)
          .eq('active', true)
          .neq('id', this.id)
          .single();

        if (existingEmail) {
          throw new Error('Email já cadastrado');
        }
      }

      const { data, error } = await supabase
        .from('usuarios')
        .update(updateData)
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;

      // Atualizar propriedades da instância
      Object.assign(this, data);
      return this;
    } catch (error) {
      throw error;
    }
  }

  // Soft delete
  async softDelete(deletedBy) {
    try {
      const { error } = await supabase
        .from('usuarios')
        .update({
          active: false,
          deleted_at: new Date().toISOString(),
          deleted_by: deletedBy
        })
        .eq('id', this.id);

      if (error) throw error;

      this.active = false;
      this.deleted_at = new Date().toISOString();
      this.deleted_by = deletedBy;

      return this;
    } catch (error) {
      throw error;
    }
  }

  // Restaurar usuário
  async restore() {
    try {
      const { error } = await supabase
        .from('usuarios')
        .update({
          active: true,
          deleted_at: null,
          deleted_by: null
        })
        .eq('id', this.id);

      if (error) throw error;

      this.active = true;
      this.deleted_at = null;
      this.deleted_by = null;

      return this;
    } catch (error) {
      throw error;
    }
  }

  // Verificar senha
  async checkPassword(password) {
    return await bcrypt.compare(password, this.senha);
  }

  // Retornar dados sem senha
  toJSON() {
    const { senha, ...userWithoutPassword } = this;
    return userWithoutPassword;
  }
}

module.exports = User;
