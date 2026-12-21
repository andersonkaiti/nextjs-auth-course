import type { PropsWithChildren } from 'react'

export default async function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="grid min-h-svh w-full place-items-center p-6 md:p-10">
      <div className="w-full">{children}</div>
    </div>
  )
}
