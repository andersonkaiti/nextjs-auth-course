'use client'

import { Button } from '@components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@components/ui/field'
import { Input } from '@components/ui/input'
import Link from 'next/link'
import { useSignIn } from '../_hooks/use-sign-in'

export function Form() {
  const { form, handleSubmit, isLoading } = useSignIn()

  const {
    register,
    formState: { errors, isSubmitting },
  } = form

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">E-mail</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="voce@exemplo.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email && <FieldError errors={[errors.email]} />}
        </Field>

        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Senha</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          {errors.password && <FieldError errors={[errors.password]} />}
        </Field>

        <Field>
          <Button type="submit" disabled={isLoading || isSubmitting}>
            Entrar
          </Button>
          <FieldDescription className="text-center">
            Não tem uma conta? <Link href="/sign-up">Cadastre-se</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
