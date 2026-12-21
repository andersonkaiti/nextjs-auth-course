import { toast } from '@components/ui/toast'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { isAxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const signUpSchema = z
  .object({
    name: z.string().trim().min(1, 'Digite seu nome completo'),
    email: z.email('Informe um e-mail válido'),
    password: z
      .string()
      .min(8, 'A senha deve ter pelo menos 8 caracteres')
      .max(72, 'A senha deve ter no máximo 72 caracteres'),
    confirmPassword: z
      .string()
      .min(8, 'A senha deve ter pelo menos 8 caracteres'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não são iguais',
    path: ['confirmPassword'],
  })

export function useSignUp() {
  const router = useRouter()

  const [isLoading, startTransition] = useTransition()

  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const handleSubmit = form.handleSubmit((data) => {
    startTransition(async () => {
      try {
        await axios.post('/api/auth/sign-up', data)

        toast.add({
          title: 'Usuário criado com sucesso!',
          type: 'success',
        })

        router.push('/sign-in')
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 409) {
          toast.add({
            title: 'Este e-mail já está cadastrado!',
            type: 'error',
          })
        }

        toast.add({
          title: 'Erro ao criar a sua conta!',
          type: 'error',
        })
      }
    })
  })

  return {
    form,
    handleSubmit,
    isLoading,
  }
}
