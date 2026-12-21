import { cn } from 'cn'
import type { ComponentProps } from 'react'

function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        'bg-muted relative overflow-hidden rounded-md',
        'before:via-foreground/10 before:absolute before:inset-0 before:animate-[tw-shimmer_1.6s_ease-in-out_infinite] before:bg-linear-to-r before:from-transparent before:to-transparent before:bg-size-[200%_100%] motion-reduce:before:hidden',
        className,
      )}
      {...props}
    />
  )
}

export { Skeleton }
