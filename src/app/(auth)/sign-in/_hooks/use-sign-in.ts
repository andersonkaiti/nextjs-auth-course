import { toast } from '@components/ui/toast'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { isAxiosError } from 'axios'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

const signInSchema = z.object({
  email: z.email('Informe um e-mail válido'),
  password: z.string().min(1, 'Informe a senha'),
})

export function useSignIn() {
  const router = useRouter()

  const [isLoading, startTransition] = useTransition()

  const form = useForm({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const handleSubmit = form.handleSubmit((formData) => {
    startTransition(async () => {
      try {
        await axios.post('/api/auth/sign-in', formData)

        toast.add({
          title: 'Autenticação realizada com sucesso!',
          type: 'success',
        })

        router.push('/')
      } catch (error) {
        if (isAxiosError(error)) {
          toast.add({
            title: 'Credenticias inválidas!',
            type: 'error',
          })
        }

        toast.add({
          title: 'Ocorreu algum erro!',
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
