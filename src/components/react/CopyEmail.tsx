import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="btn btn-ghost font-mono"
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check className="text-ctp-green size-4" /> ¡Copiado!
        </>
      ) : (
        <>
          <Copy className="size-4" /> {email}
        </>
      )}
    </button>
  )
}
