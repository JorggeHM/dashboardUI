import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  greeting?: string
  extra?: ReactNode
}

// Header sticky bajo el navbar (h=64px). Permanece visible al hacer scroll.
// Fondo opaco (bioh-black-10) para que el contenido scrolleado no se filtre.
export default function PageHeader({
  title,
  subtitle,
  greeting,
  extra,
}: PageHeaderProps) {
  return (
    <div className="sticky top-16 z-10 border-b border-bioh-black-10 bg-bioh-black-10 px-6 py-4 md:px-8 md:py-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {greeting ? (
            <p className="font-text-secondary text-xs text-bioh-black-70 sm:text-sm">
              {greeting}
            </p>
          ) : null}
          <h1 className="font-text-primary text-2xl font-extrabold leading-tight tracking-tight text-bioh-black md:text-3xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 text-xs text-bioh-black-70 sm:text-sm">
              {subtitle}
            </p>
          ) : null}
        </div>
        {extra ? <div className="shrink-0">{extra}</div> : null}
      </div>
    </div>
  )
}
