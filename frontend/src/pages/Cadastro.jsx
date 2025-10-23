import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Eye, EyeOff, UserPlus, Hotel, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { userService } from '../services/api'

const Cadastro = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm()

  const password = watch('senha')

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const response = await userService.create(data)
      
      if (response.success) {
        toast.success('Usuário criado com sucesso!')
        navigate('/login')
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao criar usuário'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  const formatCPF = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  }

  const formatPhone = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d)/, '$1-$2')
      .replace(/(\d{4})-(\d)(\d{4})/, '$1$2-$3')
  }

  return (
    <div className="fade-in">
      <Card className="w-full max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Hotel className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Criar Conta
          </h1>
          <p className="text-gray-600">
            Preencha os dados para criar sua conta
          </p>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Nome */}
            <Input
              label="Nome Completo *"
              placeholder="Seu nome completo"
              error={errors.nome?.message}
              {...register('nome', {
                required: 'Nome é obrigatório',
                minLength: {
                  value: 2,
                  message: 'Nome deve ter pelo menos 2 caracteres'
                },
                maxLength: {
                  value: 100,
                  message: 'Nome deve ter no máximo 100 caracteres'
                }
              })}
            />

            {/* Email */}
            <Input
              label="Email *"
              type="email"
              placeholder="seu@email.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email é obrigatório',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Email inválido'
                }
              })}
            />

            {/* CPF */}
            <Input
              label="CPF *"
              placeholder="000.000.000-00"
              maxLength="14"
              error={errors.cpf?.message}
              {...register('cpf', {
                required: 'CPF é obrigatório',
                pattern: {
                  value: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
                  message: 'CPF deve ter o formato 000.000.000-00'
                },
                onChange: (e) => {
                  e.target.value = formatCPF(e.target.value)
                }
              })}
            />

            {/* Telefone */}
            <Input
              label="Telefone"
              placeholder="(11) 99999-9999"
              maxLength="15"
              {...register('telefone', {
                onChange: (e) => {
                  e.target.value = formatPhone(e.target.value)
                }
              })}
            />
          </div>

          {/* Endereço */}
          <Input
            label="Endereço"
            placeholder="Rua, número, bairro, cidade"
            error={errors.endereco?.message}
            {...register('endereco', {
              maxLength: {
                value: 255,
                message: 'Endereço deve ter no máximo 255 caracteres'
              }
            })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Senha */}
            <div className="relative">
              <Input
                label="Senha *"
                type={showPassword ? 'text' : 'password'}
                placeholder="Mínimo 6 caracteres"
                error={errors.senha?.message}
                {...register('senha', {
                  required: 'Senha é obrigatória',
                  minLength: {
                    value: 6,
                    message: 'Senha deve ter pelo menos 6 caracteres'
                  }
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Confirmar Senha */}
            <Input
              label="Confirmar Senha *"
              type="password"
              placeholder="Confirme sua senha"
              error={errors.confirmarSenha?.message}
              {...register('confirmarSenha', {
                required: 'Confirmação de senha é obrigatória',
                validate: value => value === password || 'Senhas não coincidem'
              })}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate('/login')}
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
            
            <Button
              type="submit"
              loading={loading}
              className="flex-1"
              size="lg"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Criar Conta
            </Button>
          </div>
        </form>

        {/* Links */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Já tem uma conta?{' '}
            <Link
              to="/login"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Faça login aqui
            </Link>
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Cadastro
