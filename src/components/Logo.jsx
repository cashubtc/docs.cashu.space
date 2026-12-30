export function Logo() {
  return (
    <span className="flex items-center gap-2.5 whitespace-nowrap text-h3 leading-none tracking-tight">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.png"
        alt=""
        width="21"
        height="24"
        className="h-6 w-auto [image-rendering:pixelated]"
      />
      <span>
        Cashu <span className="text-muted">Docs</span>
      </span>
    </span>
  )
}
