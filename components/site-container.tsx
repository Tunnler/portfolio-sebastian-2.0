import { cn } from "@/lib/utils"

type SiteContainerProps = {
  children: React.ReactNode
  className?: string
}

export function SiteContainer({ children, className }: SiteContainerProps) {
  return (
    
    <div className={cn("mx-auto w-full px-4 md:max-w-2xl lg:max-w-3xl", className)}>
      {children}
    </div>
  )
}