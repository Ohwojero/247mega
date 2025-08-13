import Link from "next/link"

interface ZaminerLogoProps {
  asDiv?: boolean
  href?: string
}

export function ZaminerLogo({ asDiv = false, href = "/" }: ZaminerLogoProps) {
  const logoContent = (
    <>
      <div className="relative">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
          <span className="text-black font-bold text-xl">2</span>
        </div>
      </div>
      <span className="text-xl font-bold text-foreground">247megafx</span>
    </>
  )

  if (asDiv) {
    return <div className="flex items-center gap-2">{logoContent}</div>
  }

  return (
    <Link href={href} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
      {logoContent}
    </Link>
  )
}
